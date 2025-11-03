import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStackNavigationProp } from '../../stacks/app/types';
import Loader from '../../../components/loader';
import { login } from '../../../api/auth';
import sessionStorage from '../../../lib/storage/sessionStorage';
import { getProfileDetails } from '../../../api/user';
import profileStore from '../../../store/profileStore';
import { regexp } from '../../../utils/constnts';
import { showMessage } from 'react-native-flash-message';

const UnauthorizedScreen = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<AppStackNavigationProp>();

  const onSubmit = async () => {
    try {
      setLoading(true);
      const isEmailValid = regexp.email.test(email);
      if (!isEmailValid) {
        showMessage({
          message: 'Invalid email',
          type: 'danger',
        });
        return;
      }
      const { data: sessionData } = await login(email);
      await sessionStorage.store(sessionData);

      const { data: profileDetails } = await getProfileDetails();
      profileStore.load(profileDetails);

      navigation.navigate('AlertsStack');
    } catch (error) {
      showMessage({
        message: 'Login failed',
        type: 'warning',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'always'}
        contentContainerStyle={styles.container}
      >
        <Text style={styles.title}>Login</Text>

        <View style={styles.form}>
          <Text style={styles.formLabel}>Email</Text>

          <TextInput
            value={email}
            onChangeText={text => setEmail(text)}
            style={styles.input}
            textContentType="emailAddress"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
        <TouchableOpacity onPress={onSubmit} style={styles.button}>
          <Text style={styles.buttonLabel}>Submit</Text>
        </TouchableOpacity>
      </KeyboardAwareScrollView>
      {loading && <Loader fullScreen />}
    </SafeAreaView>
  );
};

export default UnauthorizedScreen;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#19213d' },
  container: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
  form: {
    rowGap: 16,
    flex: 1,
    justifyContent: 'center',
  },
  formLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: 'white',
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#767c95ff',
    borderRadius: 8,
    color: 'white',
  },
  title: {
    fontSize: 24,
    lineHeight: 1.4 * 24,
    fontWeight: '600',
    color: 'white',
    marginTop: 40,
    marginHorizontal: 'auto',
  },
  button: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
    textAlign: 'center',
  },
});
