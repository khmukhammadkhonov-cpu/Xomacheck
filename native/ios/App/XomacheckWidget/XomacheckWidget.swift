import WidgetKit
import SwiftUI

// Данные, которые приложение кладёт в App Group (см. WidgetBridgePlugin и app.js → widgetPush)
struct XData: Codable {
    var left: String        // «1 250 000 сум»
    var perDay: String      // «64 000 сум»
    var spent: String       // «3 750 000 сум»
    var month: String       // «Декабрь»
    var pct: Double         // доля потраченного от бюджета, 0…1+
    var ok: Bool            // остаток ≥ 0
    var lLeft: String       // подписи на языке пользователя
    var lPerDay: String
    var lSpent: String
    var empty: String

    static let sample = XData(left: "1 250 000 сум", perDay: "64 000 сум", spent: "3 750 000 сум", month: "Декабрь",
                              pct: 0.62, ok: true, lLeft: "Осталось", lPerDay: "в день", lSpent: "Потрачено",
                              empty: "Открой Xomacheck")
}

struct XEntry: TimelineEntry {
    let date: Date
    let data: XData?
}

struct XProvider: TimelineProvider {
    static let appGroup = "group.uz.xomacheck.app"

    func load() -> XData? {
        guard let s = UserDefaults(suiteName: XProvider.appGroup)?.string(forKey: "widget"),
              let d = s.data(using: .utf8) else { return nil }
        return try? JSONDecoder().decode(XData.self, from: d)
    }
    func placeholder(in context: Context) -> XEntry { XEntry(date: Date(), data: .sample) }
    func getSnapshot(in context: Context, completion: @escaping (XEntry) -> Void) {
        completion(XEntry(date: Date(), data: load() ?? .sample))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<XEntry>) -> Void) {
        let e = XEntry(date: Date(), data: load())
        completion(Timeline(entries: [e], policy: .after(Date().addingTimeInterval(30 * 60))))
    }
}

// Цвета в стиле приложения
let neon = Color(red: 0.24, green: 1.0, blue: 0.69)
let cyan = Color(red: 0.0, green: 0.83, blue: 1.0)
let violet = Color(red: 0.71, green: 0.48, blue: 1.0)
let coral = Color(red: 1.0, green: 0.42, blue: 0.42)
let mute = Color(red: 0.62, green: 0.72, blue: 0.69)

struct XBackground: View {
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.02, green: 0.06, blue: 0.07), Color(red: 0.03, green: 0.03, blue: 0.08)],
                           startPoint: .top, endPoint: .bottom)
            RadialGradient(colors: [neon.opacity(0.28), .clear], center: .topTrailing, startRadius: 0, endRadius: 160)
            RadialGradient(colors: [violet.opacity(0.22), .clear], center: .bottomLeading, startRadius: 0, endRadius: 160)
        }
    }
}

extension View {
    @ViewBuilder func xBackground() -> some View {
        if #available(iOSApplicationExtension 17.0, *) {
            self.containerBackground(for: .widget) { XBackground() }
        } else {
            self.padding().background(XBackground())
        }
    }
}

struct XBar: View {
    let pct: Double
    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Capsule().fill(Color.white.opacity(0.10))
                Capsule()
                    .fill(LinearGradient(colors: pct > 1 ? [coral, coral] : [neon, cyan], startPoint: .leading, endPoint: .trailing))
                    .frame(width: max(6, g.size.width * min(1, pct)))
                    .shadow(color: (pct > 1 ? coral : neon).opacity(0.7), radius: 4)
            }
        }
        .frame(height: 8)
    }
}

struct XWidgetView: View {
    @Environment(\.widgetFamily) var family
    let entry: XEntry

    var body: some View {
        let d = entry.data
        switch family {
        case .accessoryInline:
            Text(d.map { "\($0.lLeft): \($0.left)" } ?? "Xomacheck")
        case .accessoryCircular:
            Gauge(value: min(1, d?.pct ?? 0)) { Image(systemName: "creditcard") } currentValueLabel: {
                Text("\(Int(((d?.pct ?? 0) * 100).rounded()))%").font(.system(size: 12, weight: .bold))
            }
            .gaugeStyle(.accessoryCircularCapacity)
            .containerBackgroundCompat()
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text(d?.lLeft ?? "Xomacheck").font(.caption2).opacity(0.8)
                Text(d?.left ?? "—").font(.headline).minimumScaleFactor(0.6).lineLimit(1)
                if let d = d { Text("\(d.perDay) \(d.lPerDay)").font(.caption2).opacity(0.8).lineLimit(1) }
            }
            .containerBackgroundCompat()
        case .systemMedium:
            if let d = d {
                HStack(spacing: 14) {
                    VStack(alignment: .leading, spacing: 6) {
                        Text(d.month.uppercased()).font(.system(size: 11, weight: .semibold, design: .monospaced)).foregroundColor(neon).tracking(2)
                        Text(d.lLeft).font(.caption).foregroundColor(mute)
                        Text(d.left).font(.system(size: 30, weight: .heavy, design: .rounded))
                            .foregroundStyle(LinearGradient(colors: d.ok ? [neon, cyan] : [coral, coral], startPoint: .leading, endPoint: .trailing))
                            .minimumScaleFactor(0.5).lineLimit(1)
                        XBar(pct: d.pct)
                    }
                    VStack(alignment: .leading, spacing: 10) {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(d.lPerDay).font(.caption2).foregroundColor(mute)
                            Text(d.perDay).font(.system(size: 15, weight: .bold)).foregroundColor(.white).minimumScaleFactor(0.6).lineLimit(1)
                        }
                        VStack(alignment: .leading, spacing: 2) {
                            Text(d.lSpent).font(.caption2).foregroundColor(mute)
                            Text(d.spent).font(.system(size: 15, weight: .bold)).foregroundColor(violet).minimumScaleFactor(0.6).lineLimit(1)
                        }
                    }
                    .frame(width: 110, alignment: .leading)
                }
                .xBackground()
            } else {
                Text("Xomacheck").foregroundColor(neon).xBackground()
            }
        default:
            if let d = d {
                VStack(alignment: .leading, spacing: 6) {
                    Text(d.month.uppercased()).font(.system(size: 10, weight: .semibold, design: .monospaced)).foregroundColor(neon).tracking(2)
                    Spacer(minLength: 0)
                    Text(d.lLeft).font(.caption2).foregroundColor(mute)
                    Text(d.left).font(.system(size: 24, weight: .heavy, design: .rounded))
                        .foregroundStyle(LinearGradient(colors: d.ok ? [neon, cyan] : [coral, coral], startPoint: .leading, endPoint: .trailing))
                        .minimumScaleFactor(0.5).lineLimit(1)
                    XBar(pct: d.pct)
                    Text("\(d.perDay) \(d.lPerDay)").font(.caption2).foregroundColor(.white.opacity(0.85)).minimumScaleFactor(0.6).lineLimit(1)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .xBackground()
            } else {
                VStack(spacing: 6) {
                    Text("Xomacheck").font(.headline).foregroundColor(neon)
                    Text(XData.sample.empty).font(.caption2).foregroundColor(mute)
                }
                .xBackground()
            }
        }
    }
}

extension View {
    @ViewBuilder func containerBackgroundCompat() -> some View {
        if #available(iOSApplicationExtension 17.0, *) {
            self.containerBackground(for: .widget) { Color.clear }
        } else {
            self
        }
    }
}

@main
struct XomacheckWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "XomacheckWidget", provider: XProvider()) { entry in
            XWidgetView(entry: entry)
        }
        .configurationDisplayName("Xomacheck")
        .description("Сколько денег осталось на месяц")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryCircular, .accessoryInline])
    }
}
