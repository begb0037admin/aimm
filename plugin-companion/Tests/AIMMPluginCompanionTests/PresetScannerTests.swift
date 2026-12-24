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
        let index=PresetScanner.scan(soundtoys:st,audio:audio,izotope:iz)
        #expect(index.rows.count == 4)
        #expect(index.query(plugin:"Decapitator",publisher:"Soundtoys",query:"dark fat").rows.first?.name == "DarkFat")
        #expect(index.query(plugin:"Oxford EQ",publisher:"Sonnox",query:"").rows.first?.formats.count == 2)
        #expect(index.query(plugin:"Ozone 12 Exciter",publisher:"iZotope",query:"").rows.count == 1)
        #expect(!index.query(plugin:"",publisher:"",query:"").ok)
    }
}
