require "json"

package = JSON.parse(File.read(File.join(__dir__, "..", "..", "package.json")))

# Expo-only pod, linked through `podspecPath` in expo-module.config.json.
Pod::Spec.new do |s|
  s.name         = "ExpoAdapterActito"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => "15.0" }
  s.swift_version = '5.0'
  s.source       = { :git => "https://github.com/actito/actito-sdk-react-native.git", :tag => "#{s.version}" }

  s.source_files = "ExpoAdapterActito/**/*.swift"

  s.dependency "ExpoModulesCore"
  s.dependency "react-native-actito"
end
