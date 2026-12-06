const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
    const browser = await chromium.launch({headless: true, executablePath: process.env.CHROMIUM_PATH});
    try {
        const page = await browser.newPage();
        await page.goto(process.env.EDITOR_URL || pathToFileURL(path.resolve(__dirname, '../Resources/Editor/index.html')).href);
        page.setDefaultTimeout(2000);
        const failures = [];
        async function check(name, fn) {
            try { await fn(); console.log('ok', name); }
            catch (error) { failures.push(name + ': ' + error.message); }
        }
        async function tableMenuAction(name) {
            await page.locator('#doc th:focus, #doc td:focus').click({button: 'right'});
            await page.locator('#tablemenu [data-table-action="' + name + '"]').click({timeout: 1500});
        }
        await check('table actions appear only on right click on macOS and Windows', async () => {
            for (const host of ['mac', 'windows']) {
                await page.evaluate(host => {
                    document.documentElement.dataset.host = host;
                    mojian.load({markdown: '| H1 | H2 |\n| --- | --- |\n| A | B |'});
                }, host);
                assert.equal(await page.locator('#doc .table-tools').count(), 0);
                const cell = page.locator('#doc tbody td').last();
                await cell.click();
                assert.equal(await page.locator('#tablemenu').isVisible(), false);
                await cell.click({button: 'right'});
                assert.equal(await page.locator('#tablemenu').isVisible(), true);
                assert.equal(await page.locator('#tablemenu [data-table-action]').count(), 6);
                await page.keyboard.press('Escape');
                assert.equal(await page.locator('#tablemenu').isVisible(), false);
                await cell.click({button: 'right'});
                await page.locator('#status').click();
                assert.equal(await page.locator('#tablemenu').isVisible(), false);
            }
        });
        await check('right click targets the clicked cell in the correct table', async () => {
            await page.evaluate(() => mojian.load({markdown: '| First | Keep |\n| --- | --- |\n| 1 | 2 |\n\n| Left | Right |\n| --- | --- |\n| A | B |'}));
            await page.locator('#doc table').first().locator('th').first().click();
            await page.locator('#doc table').last().locator('td').last().click({button:'right'});
            await page.locator('#tablemenu [data-table-action="deleteColumn"]').click({timeout:1500});
            assert.equal(await page.locator('#doc table').first().locator('th').count(), 2);
            assert.equal(await page.locator('#doc table').last().locator('th').count(), 1);
            assert.equal(await page.locator('#doc table').last().locator('th').innerText(), 'Left');
            assert.equal(await page.locator('#tablemenu').isVisible(), false);
        });
        await check('clicking and typing in cells keeps a rendered table', async () => {
            await page.evaluate(() => { mojian.load({markdown: ''}); mojian.command('table'); });
            const cell = page.locator('#doc tbody td').first();
            await cell.click();
            assert.equal(await page.locator('#doc .source-inline').count(), 0);
            await page.keyboard.type('Alice');
            const text = await page.evaluate(() => mojian.markdown());
            assert.ok(text.includes('| Alice |'));
            await page.evaluate(markdown => mojian.load({markdown}), text);
            assert.equal(await page.locator('#doc tbody td').first().innerText(), 'Alice');
        });
        await check('inserting a table preserves existing prose', async () => {
            await page.evaluate(() => {
                mojian.load({markdown: '保留这段正文'});
                document.querySelector('#doc p').focus(); mojian.command('table');
            });
            assert.ok((await page.evaluate(() => mojian.markdown())).includes('保留这段正文'));
            assert.equal(await page.locator('#doc table').count(), 1);
        });
        await check('Tab at the last cell adds a row and Shift Tab moves back', async () => {
            await page.evaluate(() => { mojian.load({markdown: ''}); mojian.command('table'); });
            await page.locator('#doc tbody td').last().click();
            await page.keyboard.press('Tab');
            assert.equal(await page.locator('#doc tbody tr').count(), 2);
            await page.keyboard.type('new row');
            await page.keyboard.press('Shift+Tab');
            assert.equal(await page.evaluate(() => document.activeElement.textContent), '');
            assert.ok((await page.evaluate(() => mojian.markdown())).includes('new row'));
        });
        await check('cell pipes and line breaks survive saving and reopening', async () => {
            await page.evaluate(() => { mojian.load({markdown: ''}); mojian.command('table'); });
            await page.locator('#doc tbody td').first().click();
            await page.keyboard.type('a|b'); await page.keyboard.press('Shift+Enter'); await page.keyboard.type('next');
            const text = await page.evaluate(() => mojian.markdown());
            await page.evaluate(markdown => mojian.load({markdown}), text);
            assert.equal(await page.locator('#doc tbody td').count(), 2);
            assert.equal(await page.locator('#doc tbody td').first().innerText(), 'a|b\nnext');
        });
        await check('table context menu inserts and deletes rows and columns around the selected cell', async () => {
            await page.evaluate(() => mojian.load({markdown: '| H1 | H2 |\n| :--- | ---: |\n| A | B |\n| C | D |'}));
            await page.locator('#doc tbody tr').first().locator('td').last().click();
            const action = tableMenuAction;
            await action('rowBefore');
            assert.equal(await page.locator('#doc tbody tr').count(), 3);
            assert.equal(await page.locator('#doc tbody tr').nth(1).innerText(), 'A\tB');
            await action('rowAfter');
            assert.equal(await page.locator('#doc tbody tr').count(), 4);
            await action('columnBefore');
            assert.equal(await page.locator('#doc th').count(), 3);
            await action('columnAfter');
            assert.equal(await page.locator('#doc th').count(), 4);
            await action('deleteColumn');
            assert.equal(await page.locator('#doc th').count(), 3);
            await action('deleteRow');
            assert.equal(await page.locator('#doc tbody tr').count(), 3);
            const markdown = await page.evaluate(() => mojian.markdown());
            await page.evaluate(markdown => mojian.load({markdown}), markdown);
            assert.equal(await page.locator('#doc th').count(), 3);
            assert.equal(await page.locator('#doc tbody tr').count(), 3);
            assert.ok(markdown.includes(':---') && markdown.includes('---:'));
            assert.ok((await page.locator('#doc table').innerText()).includes('A'));
        });
        await check('deleting the header promotes the next row and undo restores it', async () => {
            await page.evaluate(() => mojian.load({markdown: '| H1 | H2 |\n| --- | --- |\n| A | B |'}));
            await page.locator('#doc th').first().click();
            await tableMenuAction('deleteRow');
            assert.equal(await page.locator('#doc th').first().innerText(), 'A');
            await page.evaluate(() => mojian.command('undo'));
            assert.equal(await page.locator('#doc th').first().innerText(), 'H1');
            assert.equal(await page.locator('#doc tbody tr').count(), 1);
        });
        await check('deleting the final column removes only the table and can be undone', async () => {
            await page.evaluate(() => mojian.load({markdown: '正文\n\n| H |\n| --- |\n| A |'}));
            await page.locator('#doc th').click();
            await tableMenuAction('deleteColumn');
            assert.equal(await page.locator('#doc table').count(), 0);
            assert.ok((await page.evaluate(() => mojian.markdown())).includes('正文'));
            await page.evaluate(() => mojian.command('undo'));
            assert.equal(await page.locator('#doc table').count(), 1);
        });
        await check('multiline paste renders Markdown blocks immediately', async () => {
            await page.evaluate(() => {
                mojian.load({markdown: '原文'});
                const p = document.querySelector('#doc p'); p.focus();
                const range = document.createRange(); range.selectNodeContents(p);
                const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
                mojian.insertText('# 标题\n\n| A | B |\n| --- | --- |\n| 1 | 2 |');
            });
            assert.equal(await page.locator('#doc h1').count(), 1);
            assert.equal(await page.locator('#doc table').count(), 1);
        });
        for (const [command, selector] of [['codeFence', 'pre code'], ['mathBlock', '.math-block']]) {
            await check(command + ' renders from menu', async () => {
                await page.evaluate(command => { mojian.load({markdown: ''}); mojian.command(command); }, command);
                assert.equal(await page.locator('#doc ' + selector).count(), 1, await page.locator('#doc').innerHTML());
            });
        }
        if (failures.length) throw new Error(failures.join('\n'));
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
