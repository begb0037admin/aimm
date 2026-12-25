import Foundation
import Testing
@testable import AIMMPluginCompanion

struct PresetScannerTests {
    @Test func namesAndFormatsWithoutAccessingContents() throws {
        let root = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        defer { try? FileManager.default.removeItem(at:root) }
        let st = root.appendingPathComponent("Soundtoys"), audio = root.appendingPathComponent("Audio"), iz = root.appendingPathComponent("iZotope")
        func file(_ path:URL) throws {
            try FileManager.default.createDirectory(at:path.deletingLastPathComponent(),withIntermediateDirectories:true)
            try Data([0xff,0xfe]).write(to:path)
        }
        try file(st.appendingPathComponent("Decapitator/01 Bass/DarkFat.toy"))
        try file(st.appendingPathComponent("Decapitator/01 Bass/Beefy.toy"))
        try file(st.appendingPathComponent("Rhythms/Ignore.toy"))
        try file(audio.appendingPathComponent("Sonnox/Oxford EQ/Default.aupreset"))
        try file(audio.appendingPathComponent("Sonnox/Oxford EQ/Default.vstpreset"))
        try file(iz.appendingPathComponent("Ozone 12 Exciter/Presets/Exciter Presets/Subtle Tape.xml"))
        try file(iz.appendingPathComponent("Ozone 12 Exciter/Presets/Custom/Private.xml"))
        try FileManager.default.createSymbolicLink(at:st.appendingPathComponent("Decapitator/01 Bass/Linked.toy"),withDestinationURL:st.appendingPathComponent("Decapitator/01 Bass/DarkFat.toy"))
        let index=PresetScanner.scan(soundtoys:st,audio:audio,izotope:iz,ik:root.appendingPathComponent("IK"),ssl:root.appendingPathComponent("SSL"),waves:root.appendingPathComponent("Waves"),fabfilter:root.appendingPathComponent("FabFilter"),userAudio:root.appendingPathComponent("UserAudio"))
        #expect(index.rows.count == 4)
        #expect(index.query(plugin:"Decapitator",publisher:"Soundtoys",query:"dark fat").rows.first?.name == "DarkFat")
        #expect(index.query(plugin:"Oxford EQ",publisher:"Sonnox",query:"").rows.first?.formats.count == 2)
        #expect(index.query(plugin:"Ozone 12 Exciter",publisher:"iZotope",query:"").rows.count == 1)
        #expect(!index.query(plugin:"",publisher:"",query:"").ok)
    }
    @Test func ikAndSSLModuleNamesAndAliases() throws {
        let root = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        defer { try? FileManager.default.removeItem(at:root) }
        func file(_ rel:String) throws {
            let p = root.appendingPathComponent(rel)
            try FileManager.default.createDirectory(at:p.deletingLastPathComponent(),withIntermediateDirectories:true)
            try Data([255,254]).write(to:p)
        }
        try file("IK/T-RackS 6/Presets/Module/Black 76/Drums.tr6m")
        try file("IK/T-RackS 6/Presets/Module/Black 76/Custom/Private.tr6m")
        try file("IK/T-RackS 6/Presets/Module/Black 76/ignore.wav")
        try file("IK/T-RackS 6/Presets/Global/Mixing/Mix Buss.tr6p")
        try file("IK/T-RackS 6/Presets/References/Ignore.tr6m")
        try file("SSL/BusCompressor2/Producer Presets/Glue.xml")
        try file("SSL/DeEss/Vocal.xml")
        try file("SSL/autoBUS/Smooth.xml")
        try file("SSL/NotAPlugin/Ignore.xml")
        try file("Waves/Renaissance Vox/BG Vocal.xps")
        try file("FabFilter/Pro-Q 4/Drums/Kick.ffp")
        try file("UserAudio/Plugin Alliance/Black Box Analog Design HG-2MS/Color.aupreset")
        try file("UserAudio/Plugin Alliance/Black Box Analog Design HG-2MS/Color.vstpreset")
        let x = PresetScanner.scan(soundtoys:root.appendingPathComponent("Soundtoys"),audio:root.appendingPathComponent("Audio"),izotope:root.appendingPathComponent("iZotope"),ik:root.appendingPathComponent("IK"),ssl:root.appendingPathComponent("SSL"),waves:root.appendingPathComponent("Waves"),fabfilter:root.appendingPathComponent("FabFilter"),userAudio:root.appendingPathComponent("UserAudio"))
        #expect(x.rows.count == 8)
        #expect(x.query(plugin:"R-Vox",publisher:"Waves",query:"BG Vocal").rows.count == 1)
        #expect(x.query(plugin:"Pro-Q 4",publisher:"FabFilter",query:"kick").rows.count == 1)
        #expect(x.query(plugin:"Black Box Analog Design HG-2MS",publisher:"Plugin Alliance",query:"").rows.first?.formats.count == 2)
        #expect(x.query(plugin:"Black 76 v6",publisher:"IK Multimedia",query:"drums").rows.count == 1)
        #expect(x.query(plugin:"Black 76",publisher:"SSL",query:"").rows.isEmpty)
        #expect(x.query(plugin:"T-RackS 6",publisher:"IK Multimedia",query:"").rows.count == 1)
        #expect(x.query(plugin:"SSL Native Bus Compressor 2",publisher:"Solid State Logic",query:"glue").rows.count == 1)
        #expect(x.query(plugin:"SSL DeEssentials DeEss",publisher:"SSL",query:"").rows.count == 1)
        #expect(x.query(plugin:"SSL S-BusComp",publisher:"SSL",query:"").rows.count == 1)
    }
}
