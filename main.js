// AScript iOS 最小示例：启动后等待 1 秒，点击屏幕中心位置，再打印设备信息
// 具体 API 以当前 AScript 版本的官方文档为准：
// https://www.ascript.cn/docs/ios/api/action/

function main() {
    delay(1000)

    // 示例：点击屏幕中心；实际坐标请按目标设备分辨率调整
    click(device.width / 2, device.height / 2)

    log("脚本已运行")
}

main()
