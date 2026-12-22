#if canImport(ExpoModulesCore)
    import ExpoModulesCore
    import react_native_actito
    import UIKit

    public class ActitoAppDelegateSubscriber: ExpoAppDelegateSubscriber {
        // Without a scene manifest, the ActitoKit app delegate interceptor already handles these events.
        private let isSceneBasedApp = Bundle.main.object(forInfoDictionaryKey: "UIApplicationSceneManifest") != nil

        public func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
            guard isSceneBasedApp else {
                return false
            }

            return ActitoPlugin.shared.application(app, open: url, options: options)
        }

        public func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
            // Expo waits for every subscriber to call it.
            defer { restorationHandler(nil) }

            guard isSceneBasedApp else {
                return false
            }

            return ActitoPlugin.shared.application(application, continue: userActivity, restorationHandler: { _ in })
        }
    }
#endif
