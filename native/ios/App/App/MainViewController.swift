import UIKit
import Capacitor

/// Главный экран приложения: обычный Capacitor + наш плагин для виджета.
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(WidgetBridgePlugin())
    }
}
