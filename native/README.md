# Nico lvl 30 for iPhone

The iPhone demo bundles Birthday Bay inside a Capacitor WebView. The map, encounters, photos, letters and eight collectible cards are included at install time. Music previews and Spotify require a connection. The iOS share sheet exports cards and tickets.

From this directory, install Node 22 or later and run `npm ci` followed by `npm run sync`. Open `ios/App/App.xcodeproj` in Xcode and select the App scheme. The prepared Xcode ZIP already contains the synced game and local Swift package dependencies.

On a Mac with Xcode and an available iPhone Simulator, run `./check-simulator.sh` to build the Release app, launch it, and check the welcome screen.

## TestFlight

The display name is **Nico lvl 30**. Version 1.0 uses build 1 and the proposed bundle identifier `com.juliettegudknecht.nicolvl30`. Choose the Apple Developer team in Signing & Capabilities and use the identifier registered for this app. Archive for a generic iOS device and distribute the archive to App Store Connect. For Nico to use TestFlight as an external tester, add the processed build to an external testing group and submit it for beta review. An invitation or public group link becomes usable once Apple makes the build available.
