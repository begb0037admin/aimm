import Foundation
import CryptoKit

/// Filename-only discovery from fixed vendor/system preset directories.
/// Never reads preset contents, audio, licences, or user-selected project folders.
struct PresetIndexRow: Codable, Equatable {
    let id: String
    let publisher: String
    let plugin: String
    let name: String
    let category: String
    var formats: [String]
    let source: String
}

struct PresetSearchResult: Codable {
    let ok: Bool
    let schema_version: Int
    let plugin: String
    let publisher: String
    let count: Int
    let total_for_plugin: Int
    let catalogue_count: Int
    let catalogue_plugins: Int
    let providers: [String]
    let truncated: Bool
    let rows: [PresetIndexRow]
}

struct PresetIndex {
    let rows: [PresetIndexRow]
    let providers: [String]
    let truncated: Bool

    func query(plugin: String, publisher: String, query: String, limit: Int = 1000) -> PresetSearchResult {
        let p = PresetScanner.norm(plugin), v = PresetScanner.vendorKey(publisher), q = PresetScanner.norm(query)
        let valid = !p.isEmpty && plugin.count <= 120 && publisher.count <= 120 && query.count <= 180
        let matching = valid ? rows.filter { PresetScanner.pluginKey($0.plugin, vendor: $0.publisher) == PresetScanner.pluginKey(plugin, vendor: $0.publisher) && (v.isEmpty || PresetScanner.vendorKey($0.publisher) == v) } : []
        let ambiguous = Set(matching.map(\.publisher)).count > 1
        let filtered = ambiguous ? [] : matching.filter { q.isEmpty || PresetScanner.norm($0.name + " " + $0.category).contains(q) }
        let n = max(1,min(limit,1000))
        return PresetSearchResult(ok: valid && !ambiguous, schema_version: 1, plugin: plugin, publisher: publisher, count: filtered.count,
            total_for_plugin: matching.count, catalogue_count: rows.count, catalogue_plugins: Set(rows.map { $0.publisher + "\0" + $0.plugin }).count,
            providers: providers, truncated: truncated || filtered.count > n, rows: Array(filtered.prefix(n)))
    }
}

enum PresetScanner {
    static func norm(_ s: String) -> String {
        s.decomposedStringWithCompatibilityMapping.folding(options: [.diacriticInsensitive,.caseInsensitive], locale: Locale(identifier:"en_US_POSIX")).lowercased()
            .unicodeScalars.filter { ($0.value >= 48 && $0.value <= 57) || ($0.value >= 97 && $0.value <= 122) }.map(String.init).joined()
    }
    static func vendorKey(_ vendor: String) -> String {
        let k = norm(vendor)
        return k == "solidstatelogic" ? "ssl" : k
    }
    static func pluginKey(_ plugin: String, vendor: String) -> String {
        let k = norm(plugin)
        switch vendorKey(vendor) {
        case "ikmultimedia":
            return k.hasSuffix("v6") ? String(k.dropLast(2)) : k
        case "waves":
            let aliases = ["rvox":"renaissancevox", "rcomp":"rcomp", "renaissancecompressor":"rcomp",
                           "rverb":"rverb", "renaissancereverb":"rverb", "rdeesser":"rdeesser",
                           "renaissancedeesser":"rdeesser", "rbass":"renaissancebass"]
            return aliases[k] ?? k
        case "ssl":
            let aliases = ["ssl360linkchannelstrip":"ssl360link", "ssldeessentialsdeess":"ssldeess",
                           "sslsbuscomp":"sslautobus", "sslsdynamics":"sslautodyn", "sslseq":"sslautoeq"]
            return aliases[k] ?? k
        default: return k
        }
    }
    static func scan(soundtoys: URL = URL(fileURLWithPath:"/Users/Shared/Soundtoys/Soundtoys 5"),
                     audio: URL = URL(fileURLWithPath:"/Library/Audio/Presets"),
                     izotope: URL = URL(fileURLWithPath:"/Library/Application Support/iZotope"),
                     ik: URL = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Documents/IK Multimedia"),
                     ssl: URL = URL(fileURLWithPath:"/Library/Application Support/Solid State Logic/PlugIns/Presets"),
                     waves: URL = URL(fileURLWithPath:"/Applications/Waves/Data/Presets"),
                     fabfilter: URL = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Documents/FabFilter/Presets"),
                     userAudio: URL = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Library/Audio/Presets")) -> PresetIndex {
        let fm = FileManager.default
        let keys: Set<URLResourceKey> = [.isDirectoryKey,.isRegularFileKey,.isSymbolicLinkKey]
        let excluded: Set<String> = ["user","user presets","custom","custom presets","trash","backup","backups","nks"]
        var rows: [String: PresetIndexRow] = [:], providers = Set<String>(), count = 0, truncated = false
        func dir(_ url: URL) -> Bool {
            guard let r = try? url.resourceValues(forKeys:keys) else { return false }
            return r.isDirectory == true && r.isSymbolicLink != true
        }
        func children(_ root: URL) -> [URL] {
            guard dir(root) else { return [] }
            return ((try? fm.contentsOfDirectory(at:root,includingPropertiesForKeys:Array(keys),options:[.skipsHiddenFiles])) ?? [])
                .sorted { $0.lastPathComponent < $1.lastPathComponent }
        }
        func visit(_ root: URL, vendor: String, plugin: String, formats: [String:String], source: String, parts: [String] = []) {
            guard parts.count <= 8, count < 30_000 else { truncated = true; return }
            for url in children(root) {
                if count >= 30_000 { truncated = true; return }
                let name = url.lastPathComponent
                guard let v = try? url.resourceValues(forKeys:keys), v.isSymbolicLink != true else { continue }
                if v.isDirectory == true {
                    if !excluded.contains(name.lowercased()) { visit(url,vendor:vendor,plugin:plugin,formats:formats,source:source,parts:parts+[name]) }
                    continue
                }
                count += 1
                guard v.isRegularFile == true, let format = formats[url.pathExtension.lowercased()] else { continue }
                let preset = url.deletingPathExtension().lastPathComponent
                let category = parts.isEmpty ? "Presets" : parts.joined(separator:" / ")
                guard preset.count <= 180, category.count <= 240, plugin.count <= 120,
                      !(preset+category+plugin).unicodeScalars.contains(where: { $0.value < 32 }) else { continue }
                let key = [vendor,plugin,category,preset].joined(separator:"\0")
                if var old = rows[key] { if !old.formats.contains(format) { old.formats.append(format); rows[key] = old }; continue }
                let id = SHA256.hash(data:Data(key.utf8)).prefix(10).map { String(format:"%02x",$0) }.joined()
                rows[key] = .init(id:id,publisher:vendor,plugin:plugin,name:preset,category:category,formats:[format],source:source)
            }
        }
        if dir(soundtoys) {
            providers.insert("Soundtoys")
            for d in children(soundtoys) where dir(d) && !["ShapeRhythms","WaveShapes","Rhythms","StepRhythms"].contains(d.lastPathComponent) {
                visit(d,vendor:"Soundtoys",plugin:d.lastPathComponent,formats:["toy":"Soundtoys preset"],source:"installed vendor preset folder")
            }
        }
        for vendor in ["Sonnox","Softube","Plugin Alliance","Universal Audio"] {
            let root = audio.appendingPathComponent(vendor)
            guard dir(audio),dir(root) else { continue }
            providers.insert(vendor)
            for d in children(root) where dir(d) && d.lastPathComponent != "NKS" {
                visit(d,vendor:vendor,plugin:d.lastPathComponent,formats:["aupreset":"AU preset","vstpreset":"VST3 preset","papreset":"Plugin Alliance preset"],source:"installed system preset folder")
            }
        }
        if dir(izotope) {
            providers.insert("iZotope")
            for d in children(izotope) where dir(d) {
                visit(d.appendingPathComponent("Presets"),vendor:"iZotope",plugin:d.lastPathComponent,formats:["xml":"iZotope preset"],source:"installed vendor preset folder")
            }
        }
        // Vendor preset roots only; do not index installers, models, MIDI, references, samples or controller maps.
        if dir(ik) {
            let tr = ik.appendingPathComponent("T-RackS 6/Presets")
            let modules = tr.appendingPathComponent("Module")
            for d in children(modules) where dir(d) && !excluded.contains(d.lastPathComponent.lowercased()) {
                visit(d, vendor:"IK Multimedia", plugin:d.lastPathComponent, formats:["tr6m":"T-RackS 6 module preset"], source:"installed vendor preset folder")
            }
            visit(tr.appendingPathComponent("Global"), vendor:"IK Multimedia", plugin:"T-RackS 6", formats:["tr6p":"T-RackS 6 chain preset"], source:"installed vendor preset folder")
            visit(ik.appendingPathComponent("AmpliTube 5/Presets"), vendor:"IK Multimedia", plugin:"AmpliTube 5", formats:["at5p":"AmpliTube 5 preset"], source:"installed vendor preset folder")
            visit(ik.appendingPathComponent("MODO BASS 2/Presets"), vendor:"IK Multimedia", plugin:"MODO BASS 2", formats:["mb2":"MODO BASS 2 preset"], source:"installed vendor preset folder")
            visit(ik.appendingPathComponent("MODO DRUM/PresetsGlobal"), vendor:"IK Multimedia", plugin:"MODO DRUM", formats:["mdrp":"MODO DRUM kit preset"], source:"installed vendor preset folder")
            if rows.values.contains(where: { $0.publisher == "IK Multimedia" }) { providers.insert("IK Multimedia") }
        }
        if dir(ssl) {
            let names = ["Blitzer":"SSL Blitzer", "BusCompressor2":"SSL Native Bus Compressor 2",
                         "ChannelStrip2":"SSL Native Channel Strip 2", "DeEss":"SSL DeEss",
                         "Digicrush":"SSL Digicrush", "G3MultiBusComp":"SSL G3 MultiBusComp",
                         "GateVerb":"SSL GateVerb", "Meter":"SSL Meter", "MeterPro":"SSL Meter Pro",
                         "Module8":"SSL Module8", "PlateVerb":"SSL PlateVerb",
                         "SSL360Link":"SSL 360 Link", "SSL360LinkBusCompressor":"SSL 360 Link Bus Compressor",
                         "SSL4KB":"SSL 4K B", "SSL4KE":"SSL 4K E", "SSL4KG":"SSL 4K G",
                         "SpringVerb":"SSL SpringVerb", "SubGen":"SSL SubGen", "XGate":"SSL X-Gate",
                         "XLimit":"SSL X-Limit", "autoBUS":"SSL autoBUS", "autoDYN":"SSL autoDYN", "autoEQ":"SSL autoEQ"]
            for (folder, name) in names.sorted(by: { $0.key < $1.key }) {
                visit(ssl.appendingPathComponent(folder), vendor:"SSL", plugin:name, formats:["xml":"SSL preset"], source:"installed vendor preset folder")
            }
            if rows.values.contains(where: { $0.publisher == "SSL" }) { providers.insert("SSL") }
        }
        // Native vendor presets in these fixed, format-specific directories.
        if dir(waves) {
            for d in children(waves) where dir(d) && !excluded.contains(d.lastPathComponent.lowercased()) {
                visit(d,vendor:"Waves",plugin:d.lastPathComponent,formats:["xps":"Waves preset"],source:"installed vendor preset folder")
            }
            if rows.values.contains(where: { $0.publisher == "Waves" }) { providers.insert("Waves") }
        }
        if dir(fabfilter) {
            for d in children(fabfilter) where dir(d) && !excluded.contains(d.lastPathComponent.lowercased()) {
                visit(d,vendor:"FabFilter",plugin:d.lastPathComponent,formats:["ffp":"FabFilter preset"],source:"installed vendor preset folder")
            }
            if rows.values.contains(where: { $0.publisher == "FabFilter" }) { providers.insert("FabFilter") }
        }
        for vendor in ["Plugin Alliance","Sonnox","Softube","Universal Audio","FabFilter","SSL","IK Multimedia"] {
            let root = userAudio.appendingPathComponent(vendor)
            guard dir(userAudio),dir(root) else { continue }
            for d in children(root) where dir(d) && !excluded.contains(d.lastPathComponent.lowercased()) {
                visit(d,vendor:vendor,plugin:d.lastPathComponent,formats:["aupreset":"AU preset","vstpreset":"VST3 preset","papreset":"Plugin Alliance preset"],source:"installed user preset folder")
            }
            if rows.values.contains(where: { $0.publisher == vendor }) { providers.insert(vendor) }
        }
        return PresetIndex(rows:rows.values.sorted { [$0.publisher,$0.plugin,$0.category,$0.name].joined(separator:"\0").lowercased() < [$1.publisher,$1.plugin,$1.category,$1.name].joined(separator:"\0").lowercased() },
                           providers:providers.sorted(),truncated:truncated)
    }
}
