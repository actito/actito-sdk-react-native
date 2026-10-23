import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import Card from '../../components/card-view';
import { mainStyles } from '../../styles/styles';
import { Actito } from 'react-native-actito';
import { useSnackbarContext } from '../../contexts/snackbar';

export const CustomEventView = () => {
  const { addSnackbarInfoMessage } = useSnackbarContext();
  const [eventName, setEventName] = useState('');
  const [shouldIncludeDataFields, setShouldIncludeDataFields] = useState(false);
  const dataFields = {
    key_one: 'value_one',
    key_two: 'value_two',
  };

  async function registerCustomEvent() {
    try {
      if (shouldIncludeDataFields) {
        await Actito.events().logCustom(eventName, dataFields);

        setShouldIncludeDataFields(false);
      } else {
        await Actito.events().logCustom(eventName);
      }

      setEventName('');
      console.log('=== Logged custom event successfully ===');

      addSnackbarInfoMessage({
        message: 'Logged custom event successfully.',
        type: 'success',
      });
    } catch (e) {
      console.log('=== Error logging custom event ===');
      console.log(JSON.stringify(e));

      addSnackbarInfoMessage({
        message: 'Error logging custom event.',
        type: 'error',
      });
    }
  }

  return (
    <ScrollView keyboardShouldPersistTaps={'handled'}>
      <View style={mainStyles.main_view_container}>
        <View style={mainStyles.section_title_row} />

        <Card>
          <TextInput
            style={mainStyles.input_text}
            placeholder={'Enter Asset Group'}
            onChangeText={setEventName}
            value={eventName}
          />

          <View style={mainStyles.divider} />

          <TouchableOpacity
            style={eventName.length === 0 && mainStyles.button_disabled}
            disabled={eventName.length === 0}
            onPress={registerCustomEvent}
          >
            <View style={mainStyles.button}>
              <Text>Register</Text>
            </View>
          </TouchableOpacity>
        </Card>

        <View style={mainStyles.check_box_row}>
          <Checkbox.Item
            label={'Include data fields'}
            position={'leading'}
            mode={'android'}
            style={mainStyles.checkBox}
            status={shouldIncludeDataFields ? 'checked' : 'unchecked'}
            onPress={() => setShouldIncludeDataFields((value) => !value)}
          />
        </View>
      </View>
    </ScrollView>
  );
};
