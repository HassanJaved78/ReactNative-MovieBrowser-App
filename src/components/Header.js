import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { s, vs } from 'react-native-size-matters';

const Header = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MovieExplorer</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: vs(55),
    backgroundColor: '#242427',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(15),
  },
  backButton: {
    width: s(35),
  },
  logo: {
    color: '#FFFFFF',
    fontSize: s(20),
    fontWeight: 'bold',
  },
  rightSpace: {
    width: s(35),
  },
});

export default Header;
