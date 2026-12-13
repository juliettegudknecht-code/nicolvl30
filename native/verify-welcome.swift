import Foundation
import Vision

let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
let image = URL(fileURLWithPath: CommandLine.arguments[1])
try VNImageRequestHandler(url: image).perform([request])
let words = (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: " ").lowercased()
print(words)
exit(words.contains("start with cosmo") && words.contains("nico") ? 0 : 1)
