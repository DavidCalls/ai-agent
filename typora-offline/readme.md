# 墨笺打包

墨笺是本地 Markdown 编辑器。Mac 和 Windows 共用 `Resources/Editor` 里的页面。Mac 窗口在 `Sources`，Windows 宿主在 `windows`。

现在能打两个包：

- Mac：一个通用包，同时包含 Apple 芯片和 Intel
- Windows：x64

没有 Linux 包。

## 准备

Mac 包需要 Xcode 命令行工具里的 `clang`。

Windows 包需要 Go 1.23。`go` 在 PATH 里，或者放在 `~/bin/go`。依赖下载走 `https://goproxy.io,direct`，已经缓存过就可以离线编。

打包机上的模型密钥在系统偏好设置里，不会写进安装包。

版本号默认读取 `VERSION`（当前为 `1.0.16`）。要打别的版本，在脚本后面加上一个 `主.次.修订` 形式的号，例如 `1.2.0`。

## Mac

在 `typora-offline` 目录执行：

```bash
./build.sh
./build.sh 1.2.0
```

产物：

```text
typora-offline/build/Mojian-1.0.16.app
typora-offline/build/Mojian-1.2.0.app
```

应用包里的版本号和文件名一致。这是 arm64 和 x86_64 合成的一个应用。发给别人时只发这个 `.app`。对方第一次打开如果被拦截，右键点「打开」。签名是本机临时签名，没有公证。

## Windows

在 `typora-offline` 目录执行：

```bash
./build-windows.sh
./build-windows.sh 1.2.0
```

脚本会编译 `Mojian.exe`，把 `Resources/Editor` 复制到 exe 旁边，并写入 `version.txt`。产物是整个目录：

```text
typora-offline/build/Mojian-Windows-x64-1.0.16/
  Mojian.exe
  Editor/
  version.txt
```

目录里的文件要一起发。Windows 上需要 Edge WebView2。这个目录不能在 Mac 上运行。

## 菜单

Mac 用系统原生菜单（`Sources/TYWindowController.m`），Windows 没有原生菜单，用的是页面顶部的 HTML 菜单栏。页面靠 `html[data-host="windows"]` 判断要不要显示这排菜单：页面脚本会按 user agent 自己判断一次，宿主也会再补一次，两边都做，谁先到都算数。宿主注入的脚本在文档解析前执行，那时 `document.documentElement` 可能还不存在，所以要等文档就绪后再补。

改完 `Resources/Editor` 一定要重新跑打包脚本。旧包里的页面没有那个判断脚本，Windows 上就只有左上角一个「墨笺」，看不到菜单。

## 不要一起发出去的东西

不要发整个 `typora-offline` 目录。源码、`evidence` 里的对照截图、本机偏好设置都不在安装包里。

## 更新应用图标

Logo 原图在 `branding/mojian-logo.png`，生成提示词在 `branding/logo-prompt.txt`。
`Resources/AppIcon.png` 是 1024 像素打包源图；侧栏使用 `Resources/Editor/assets/mojian-logo.png`。
替换源图后，在 Mac 上运行 `./build-icons.sh`，生成 ICNS、ICO 和 Windows 的 `rsrc_windows_amd64.syso`，再运行两个构建脚本。Windows 窗口使用资源组 1，与 EXE 图标相同。

## AIGC 快捷键

打开润色：Mac 按住 Command，依次按 A、I；Windows 按住 Ctrl，依次按 A、I（间隔不超过 1.5 秒）。释放修饰键会取消组合。单独全选、斜体快捷键保留；AIGC 润色始终处理全文，忽略正文和源码中的选区。

## 生成、代码块与思考设置

AIGC 输出使用渐进打印队列，生成中保持滚动到末尾，接收完成后再显示完整对照。代码块顶部支持常用及自定义语言、删除整块；空代码块可按 Backspace 删除，支持撤销。

思考规则保存在 `Resources/Editor/model-policies.json`，构建时由 `scripts/sync_model_policies.py` 同步嵌入两个宿主。当前接口为 OpenAI 兼容 Chat Completions。规则区分可关闭、默认非思考、服务端强制思考以及未知协议：强制思考型号会阻止请求并提示；未知型号显示未识别，不虚构已关闭。规则不等于所有供应商或代理的实测兼容承诺。

## 段落快捷键与代码块

段落菜单全部 26 项功能均有 Mac/Windows 快捷键，详见 [快捷键表](docs/shortcuts.md)。键位由同一配置生成原生菜单和 Windows 提示。代码块右键切换语言或删除整块，关键字、字符串、数字与注释实时高亮，正文不常驻操作栏。
