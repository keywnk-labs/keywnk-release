# Homebrew cask for keywnk. The release workflow fills in 0.32.0 and
# a64c4168477417476cdfff7fab26ad396862dea96e97da276325867fe5f74910 and attaches the result to the release; copy it to a tap
# (e.g. homebrew-tap/Casks/keywnk.rb) to publish it.
cask "keywnk" do
  version "0.32.0"
  sha256 "a64c4168477417476cdfff7fab26ad396862dea96e97da276325867fe5f74910"

  url "https://github.com/keywnk/keywnk/releases/download/v#{version}/keywnk-#{version}-macos-universal.dmg"
  name "keywnk"
  desc "Keyboard launcher for files, apps, commands and plugins"
  homepage "https://github.com/keywnk/keywnk"

  depends_on macos: :sonoma

  app "keywnk.app"

  # It runs in the menu bar: quit it before it is replaced or removed.
  # After an upgrade Homebrew starts it again.
  uninstall quit: "io.github.fufushih.keywnk"

  # The launch agent is written by the app when "Launch at startup" is on.
  # Not removed by `uninstall launchctl:`: that runs on every upgrade too,
  # and would turn the setting off each time.
  zap trash: [
    "~/.keywnk",
    "~/Library/LaunchAgents/dev.keywnk.launcher.plist",
  ]
end
