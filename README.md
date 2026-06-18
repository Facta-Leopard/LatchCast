# LatchCast

macOS 26+ single-window recording app built with SwiftUI, ScreenCaptureKit, and AVFoundation.

## Current Scope

- Video: selected window only
- Audio: selected window owner app audio through ScreenCaptureKit
- Microphone: off by default and requested only when enabled
- Output: local MP4/MOV recording with atomic temp-file finalization
- Streaming: deferred behind `StreamingOutputProtocol` for a later update; no network entitlement or streaming UI ships in this build
- Help: in-app How to Use guide with direct actions for permissions, refresh, and settings
- Localization: English, Korean, Japanese, Simplified Chinese, Traditional Chinese, Spanish, German, and French

The public-facing app name, product bundle, and internal Swift module name are `LatchCast`. The bundle identifier is `com.factaleopard.LatchCast`.

## Privacy And Review Notes

- Recordings are written locally to the user-selected destination and are not uploaded by this build.
- Screen capture permission is used to list recordable windows and record the selected window only.
- Microphone permission is requested only after the user explicitly enables microphone capture.
- The app ships without third-party runtime dependencies or tracking SDKs.
- `PrivacyInfo.xcprivacy` declares no data collection, no tracking, and required reason API usage for app-only `UserDefaults` plus recovery file timestamp metadata.

## Public Pages

GitHub Pages content lives in `docs/` and is designed to be served from `https://facta-leopard.github.io/LatchCast/`.

- Home: `docs/index.html`
- Privacy Policy: `docs/privacy.html`
- Support: `docs/support.html`

Privacy and support content keep all supported app languages on the same URL instead of using language-specific subpaths: English, Korean, Japanese, Simplified Chinese, Traditional Chinese, Spanish, German, and French.

## Architecture

- `AppState` owns user workflow state and coordinates services.
- `ShareableContentService` discovers capturable windows.
- `ScreenCaptureEngine` owns the ScreenCaptureKit stream.
- `SampleBufferRouter` validates screen frames, updates preview/audio meters, and forwards media buffers.
- `AssetWriterRecordingOutput` writes local recordings through AVAssetWriter.
- `OutputCoordinator` keeps recording and future streaming outputs behind separate protocols.
- `DeferredStreamingOutput` preserves the streaming adapter shape without shipping RTMP/SRT behavior.
- `AppLanguage` stores the optional language override; `system` stores no override and follows macOS language settings.

## Build And Verify

```sh
xcodebuild -project LatchCast.xcodeproj -scheme LatchCast -configuration Debug -destination 'platform=macOS,arch=arm64' -derivedDataPath .build/DerivedData test
xcodebuild -project LatchCast.xcodeproj -scheme LatchCast -configuration Release -destination 'platform=macOS,arch=arm64' -derivedDataPath .build/DerivedData clean build
xcodebuild -project LatchCast.xcodeproj -scheme LatchCast -configuration Debug -destination 'platform=macOS,arch=arm64' -derivedDataPath .build/DerivedData analyze
```

The current project uses Apple Development signing for local validation. Before App Store submission, confirm that `com.factaleopard.LatchCast` exists in App Store Connect for the production team, switch archive signing to the App Store distribution identity, and provide the required privacy policy URL on the product page.
