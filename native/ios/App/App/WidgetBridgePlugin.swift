import Foundation
import Capacitor
import WidgetKit

/// Мост JS → виджет: приложение кладёт сводку (JSON) в общую App Group,
/// виджет на экране «Домой» её читает.
@objc(WidgetBridgePlugin)
public class WidgetBridgePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "WidgetBridgePlugin"
    public let jsName = "WidgetBridge"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise)
    ]
    static let appGroup = "group.uz.xomacheck.app"

    @objc func set(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else {
            call.reject("json is required")
            return
        }
        UserDefaults(suiteName: WidgetBridgePlugin.appGroup)?.set(json, forKey: "widget")
        WidgetCenter.shared.reloadAllTimelines()
        call.resolve()
    }
}
