import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Button,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

let historyData: string[] = []

export default function CalculatorScreen() {
    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [result, setResult] = useState<number | null> (null)
    const router = useRouter()

    const handleOperation = (operator: string) => {
        const a = parseFloat(num1)
        const b = parseFloat(num2)
        if (isNaN(a) || isNaN(b)) return

        let res = 0
        let record = ""
        if (operator === "+") {
            res = a + b
            record = `${a} + ${b} = ${res}`
        }else {
            res = a - b
            record = `${a} - ${b} = ${res}`
        }

        setResult(res)
        historyData.unshift(record)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculator</Text>
            <Text>Result: {result !== null ? result : ""}</Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
                placeholder="Enter first number"
            />
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
                placeholder="Enter second number"
            />

            <View style={styles.row}>
                <Button title="+" onPress={() => handleOperation("+")} />
                <Button title="-" onPress={() => handleOperation("-")} />
            </View>

            <Button title="History" onPress={() => router.push("/history")} />
        </View>
    )
}
export { historyData };

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center", justifyContent: "center" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
    input: {
      borderWidth: 1,
      width: 150,
      marginVertical: 5,
      padding: 5,
      textAlign: "center",
    },
    row: { flexDirection: "row", marginVertical: 10, width: 150, justifyContent: "space-around" },
    button: { color: "black"}
  });