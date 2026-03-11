import { StyleSheet ,View } from 'react-native'
import Colors from '../../constants/colors';

function Card({ children }) {
    return <View style={styles.card}> {children} </View>
}

export default Card;

const styles = StyleSheet.create({
    card: {
    marginTop: 36,
    marginHorizontal: 20,
    padding: 16,
    backgroundColor: Colors.Primary800,
    borderRadius: 8,
    elevation: 4,
    alignItems: "center",
    justifyContent: "center",
  },
})