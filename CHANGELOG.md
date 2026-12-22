# CHANGELOG

## Upcoming release

- Add UIScene support

**Important notice:** React Native apps adopting the UIScene life cycle and using `Actito.onUrlOpened()` need to forward the scene events to the SDK.
Add the following calls to your `SceneDelegate`. Expo apps using the default `ExpoAppSceneDelegate` don't need any changes, as the SDK handles it for you.

```swift
import react_native_actito

func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
  // ...
  ActitoPlugin.scene(scene, willConnectTo: session, options: connectionOptions)
}

func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
  // ...
  ActitoPlugin.scene(scene, openURLContexts: URLContexts)
}

func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
  // ...
  ActitoPlugin.scene(scene, continue: userActivity)
}
```

## 5.3.0

- Bump minimum deployment target to iOS 15 for XCode 27 compatibility
- Deprecate `announcement` authorization option and `allowAnnouncement` category option as they have no effect on iOS 15 and later

#### Native changes

##### iOS

- Fix Expo framework detection

##### Android

- Add string resources support for beacons foreground service notification title and text
- Fix alert type notification dismissal during configuration changes
- Fix notification activity action bar state during configuration changes
- Fix scrolling for alert notification with actions when required

## 5.2.0

- Add new Pass notification type (re.notifica.notification.Pass)
- Add integration with Qualifio SDK
- Add framework detection

#### Native changes

##### iOS

- Fix preferred language update when only region or language value is changed

##### Android

- Fix notification UI crash when the required data is unavailable
- Fix trampoline intent flow when the open events fail

## 5.1.0

#### Native changes

##### Android

- Add a hook to customise the notification generated for the lock screen.

## 5.0.0

Prior to upgrading to v5.x, consult the [Migration Guide](./MIGRATION.md), which outlines all necessary changes and procedures to ensure a smooth migration.

**Important changes since v4.x:**

- Added name and size restrictions to tag names, event names and event payloads
- Crash reporting is deprecated and disabled by default. We recommend using another solution to collect crash analytics

#### Native changes

- Add required referrer for embedded YouTube videos
- Improved network request retry mechanism

##### iOS

- Add option to enable reader mode in in-app browser
- Align with Swift 6 and its Strict Concurrency requirements
- Improved UI for iOS 26
- Changed the default `presentationOptions` to `[.banner, .badge, .sound]`
- Offload PKPass loading to the background
- Fix APNS token registration race condition

##### Android

- Updated to Kotlin 2.0
- Fix conflicting flags in geo pending intents

## 5.0.0-beta.2

- Added name and size restrictions to tag names, event names and event payloads
- Crash reporting is deprecated and disabled by default. We recommend using another solution to collect crash analytics

#### Native changes

- Add required referrer for embedded YouTube videos
- Improved network request retry mechanism

##### iOS

- Add option to enable reader mode in in-app browser
- Align with Swift 6 and its Strict Concurrency requirements
- Improved UI for iOS 26
- Changed the default `presentationOptions` to `[.banner, .badge, .sound]`
- Offload PKPass loading to the background
- Fix APNS token registration race condition

##### Android

- Updated to Kotlin 2.0
- Fix conflicting flags in geo pending intents

Prior to upgrading to v5.x, consult the [Migration Guide](./MIGRATION.md), which outlines all necessary changes and procedures to ensure a smooth migration.
