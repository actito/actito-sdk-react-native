import {
  type EmitterSubscription,
  NativeEventEmitter,
  NativeModules,
  Platform,
} from 'react-native';
import type {
  ActitoInAppMessage,
  ActitoInAppMessageAction,
} from './models/actito-in-app-message';

const LINKING_ERROR =
  `The package 'react-native-actito-in-app-messaging' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

// @ts-expect-error
const isTurboModuleEnabled = global.__turboModuleProxy != null;

const ActitoInAppMessagingModule = isTurboModuleEnabled
  ? require('./NativeActitoInAppMessagingModule').default
  : NativeModules.ActitoInAppMessagingModule;

const NativeModule = ActitoInAppMessagingModule
  ? ActitoInAppMessagingModule
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

type ActitoInAppMessagingEventDefinitions = {
  'com.actito.iam.message_presented': [ActitoInAppMessage];
  'com.actito.iam.message_finished_presenting': [ActitoInAppMessage];
  'com.actito.iam.message_failed_to_present': [ActitoInAppMessage];
  'com.actito.iam.action_executed': [
    {
      readonly message: ActitoInAppMessage;
      readonly action: ActitoInAppMessageAction;
    },
  ];
  'com.actito.iam.action_failed_to_execute': [
    {
      readonly message: ActitoInAppMessage;
      readonly action: ActitoInAppMessageAction;
      readonly error?: string | null;
    },
  ];
};

export class ActitoInAppMessaging {
  private static readonly eventEmitter =
    new NativeEventEmitter<ActitoInAppMessagingEventDefinitions>(NativeModule);

  //
  // Methods
  //

  /**
   * Indicates whether in-app messages are currently suppressed.
   *
   * @returns {Promise<boolean>} - A promise that resolves to `true` if message
   * dispatching and the presentation of in-app messages are temporarily
   * suppressed and `false` if in-app messages are allowed to be presented.
   */
  public static async hasMessagesSuppressed(): Promise<boolean> {
    return await NativeModule.hasMessagesSuppressed();
  }

  /**
   * Sets the message suppression state.
   *
   * When messages are suppressed, in-app messages will not be presented to the
   * user. By default, stopping the in-app message suppression does not
   * re-evaluate the foreground context.
   *
   * To trigger a new context evaluation after stopping in-app message
   * suppression, set the `evaluateContext` parameter to `true`.
   *
   * @param {boolean} suppressed - Set to `true` to suppress in-app messages, or
   * `false` to stop suppressing them.
   * @param {boolean} evaluateContext - Set to `true` to re-evaluate the foreground
   * context when stopping in-app message suppression.
   * @returns {Promise<void>} - A promise that resolves when the message suppression
   * state has been successfully set.
   */
  public static async setMessagesSuppressed(
    suppressed: boolean,
    evaluateContext?: boolean
  ): Promise<void> {
    const data = {
      suppressed: suppressed,
      evaluateContext: evaluateContext,
    };

    await NativeModule.setMessagesSuppressed(data);
  }

  //
  // Events
  //

  /**
   * Called when an in-app message is successfully presented to the user.
   *
   * @param callback - A callback that will be invoked with the result of the
   * onMessagePresented event. It will provide the {@link ActitoInAppMessage}
   * that was presented.
   * @returns {EmitterSubscription} - The {@link EmitterSubscription} for the
   * onMessagePresented event.
   */
  public static onMessagePresented(
    callback: (message: ActitoInAppMessage) => void
  ): EmitterSubscription {
    return this.eventEmitter.addListener(
      'com.actito.iam.message_presented',
      callback
    );
  }

  /**
   * Called when the presentation of an in-app message has finished.
   *
   * This method is invoked after the message is no longer visible to the user.
   *
   * @param callback - A callback that will be invoked with the result of the
   * onMessageFinishedPresenting event. It will provide the
   * {@link ActitoInAppMessage} that finished presenting.
   * @returns {EmitterSubscription} - The {@link EmitterSubscription} for the
   * onMessageFinishedPresenting event.
   */
  public static onMessageFinishedPresenting(
    callback: (message: ActitoInAppMessage) => void
  ): EmitterSubscription {
    return this.eventEmitter.addListener(
      'com.actito.iam.message_finished_presenting',
      callback
    );
  }

  /**
   * Called when an in-app message failed to present.
   *
   * @param callback - A callback that will be invoked with the result of the
   * onMessageFailedToPresent event. It will provide the
   * {@link ActitoInAppMessage} that failed to present.
   * @returns {EmitterSubscription} - The {@link EmitterSubscription} for the
   * onMessageFailedToPresent event.
   */
  public static onMessageFailedToPresent(
    callback: (message: ActitoInAppMessage) => void
  ): EmitterSubscription {
    return this.eventEmitter.addListener(
      'com.actito.iam.message_failed_to_present',
      callback
    );
  }

  /**
   * Called when an action is successfully executed for an in-app message.
   *
   * @param callback - A callback that will be invoked with the result of the
   * onActionExecuted event. It will provide the
   * {@link ActitoInAppMessageAction} that was executed and the
   * {@link ActitoInAppMessage} for which the action was executed.
   * @returns {EmitterSubscription} - The {@link EmitterSubscription} for the
   * onActionExecuted event.
   */
  public static onActionExecuted(
    callback: (data: {
      readonly message: ActitoInAppMessage;
      readonly action: ActitoInAppMessageAction;
    }) => void
  ): EmitterSubscription {
    return this.eventEmitter.addListener(
      'com.actito.iam.action_executed',
      callback
    );
  }

  /**
   * Called when an action execution failed for an in-app message.
   *
   * This method is triggered when an error occurs while attempting to execute
   * an action.
   *
   * @param callback - A callback that will be invoked with the result of the
   * onActionFailedToExecuted event. It will provide the
   * {@link ActitoInAppMessageAction} that failed to execute and the
   * {@link ActitoInAppMessage} for which the action was attempted.
   * @returns {EmitterSubscription} - The {@link EmitterSubscription} for the
   * onActionFailedToExecute event.
   */
  public static onActionFailedToExecute(
    callback: (data: {
      readonly message: ActitoInAppMessage;
      readonly action: ActitoInAppMessageAction;
      readonly error?: string | null;
    }) => void
  ): EmitterSubscription {
    return this.eventEmitter.addListener(
      'com.actito.iam.action_failed_to_execute',
      callback
    );
  }
}
