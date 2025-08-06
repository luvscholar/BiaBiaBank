import { Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Link } from "expo-router";
export default function Index() {
  return (
    <View style={styles.container}>
      
      <Image 
        source={require('../assets/images/banner.png')} 
        style={styles.banner}
        resizeMode="contain"
        />
        
      <Text>Balance</Text>
      <View style={styles.balanceBox}>
        <Text style={styles.balance}>$21,373.95</Text>
        <View style={styles.rowButton}>
          
          <TouchableOpacity style={styles.actionButton}> 
            <Link href='/transferScreen'> 
              <Text style={styles.buttonText}>Transfer</Text>
            </Link>
          </TouchableOpacity> 
          
          <TouchableOpacity style={styles.actionButton}> 
            <Link href='/BuyAirtime'>
              <Text style={styles.buttonText}>Buy Airtime</Text>
            </Link> 
          </TouchableOpacity> 
        
          <TouchableOpacity style={styles.actionButton}>  
            <Text style={styles.buttonText}>Pay Bills</Text>
          </TouchableOpacity> 
        </View>
      </View>

      <Text style={styles.subHeader}>Recent Activity</Text>
      
          <View style={styles.transaction}>
            <Text style={styles.transactionText}>NEPA Bill</Text>
            <Text style={styles.transactionDate}>Today </Text>
            <Text style={styles.transactionAmount}>₦5,000</Text>
          </View>

          <View style={styles.transaction}>
            <Text style={styles.transactionText}>Cab fair</Text>
            <Text style={styles.transactionDate}>Today </Text>
            <Text style={styles.transactionAmount}>₦35,000</Text>
          </View>

          <View style={styles.transaction}>
            <Text style={styles.transactionText}>Food delivery</Text>
            <Text style={styles.transactionDate}>Today </Text>
            <Text style={styles.transactionAmount}>₦15,000</Text>
          </View>
        
      
    </View>

  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a23',
    padding: 20,
  },
    balanceBox: {
    backgroundColor: '#1e1e3f',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  balance: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 20,
  },
    rowButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
    actionButton: {
    backgroundColor: '#2b7cff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  subHeader: {
    color: '#8fbff7',
    fontSize: 18,
    marginBottom: 10,
  },
    transaction: {
    backgroundColor: '#1e1e3f',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  transactionText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDate: {
    color: '#999',
    fontSize: 12,
  },
  transactionAmount: {
    color: '#8fbff7',
    fontSize: 16,
    fontWeight: 'bold',
    position: 'absolute',
    right: 15,
    top: 15,
  },
  banner: {
    width: '100%',
    height: undefined,       // let height scale automatically
    aspectRatio: 3,          // adjust this to match your image's width:height ratio
  },
});