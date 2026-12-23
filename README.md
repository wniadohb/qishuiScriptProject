# qishuiScriptProject

AScript iOS 项目材料包，包含本机已下载的主程序安装包与 Windows 激活工具入口。

## 文件说明

| 文件 | 说明 |
|---|---|
| `ascript-ios-active-v4.3.exe` | AScript iOS Agent 模式 Windows 激活工具 V4.3 |
| `AScript-4011-yq5.ipa` | AScript iOS 4.0.11 已签名安装包（2026-11-29 更新） |

## 下载来源

- 激活工具：<https://airscript.oss-cn-hangzhou.aliyuncs.com/ios/active/ascript-ios-active-v4.3.exe>
- AScript 已签名包：<https://airscript.oss-cn-hangzhou.aliyuncs.com/ios/ios-tj/AScript-4011-yq5.ipa>
- 官方 Agent 激活说明：<https://www.ascript.cn/docs/ios/download/wda-mode/>
- 官方下载安装说明：<https://www.ascript.cn/docs/ios/download/app/>

## 使用步骤

1. 先在 iPhone 上安装并信任 `AScript-4011-yq5.ipa`。
2. 进入 iPhone「设置 → 隐私与安全性 → 开发者模式」，开启开发者模式。
3. 用 USB 连接 iPhone 到 Windows 电脑，运行 `ascript-ios-active-v4.3.exe`。
4. 在激活工具中点击激活，等待提示成功。
5. 打开手机上的 AScript；若闪退就重复点击，直到出现 XCTest 页面并输入锁屏密码。
6. 页面出现 `Automation Running` 即表示激活成功。

> 注意：激活后可拔出 USB，但手机关机后需要重新激活。

## 示例脚本

`main.js` 是一个最小可运行示例，连接设备后可在 AScript 编辑器中替换为实际业务脚本。
