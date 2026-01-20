import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    {/* สั่งโหลดข้อมูลตอนเริ่มต้นแอพ */}
    useEffect(() => {
        loadAnimal()
}, [])
    
  {/* คำสั่งบันทึก */}
    async function saveAnimal(){
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
    }
   {/* สั่งโหลด */}
   async function loadAnimal(){
   const a = await AsyncStorage.getItem("animal")
   setAnimalName(a!.toString())
   }
   
   {/* สั่งลบ */}
   async function removeAnimal(){
    await AsyncStorage.removeItem("animal")
    setAnimalName("")
   }


    return (
        <View style={myStyles.container}>
            {/* แสดงข้อความ */}
            <Text style={{ fontSize:30}}>
                Animal : {animalName}
            </Text>
            {/* กรอกค่า */}
            <TextInput style={myStyles.input} value={value} onChangeText={setValue}/>

            {/* ปุ่มกดบันทึก */}
            <TouchableOpacity style={myStyles.btnSave} onPress={saveAnimal}>
                <Text style={{ color: 'white' }}>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity style={myStyles.btnDelete} onPress={removeAnimal}>
                <Text style={{ color: 'white' }}>ลบ</Text>
            </TouchableOpacity>


        </View>
    )
}


const myStyles = StyleSheet.create({
     container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        gap:10
        
     },
     input:{
        borderWidth:1,
        width:"80%",
     },
     btnDelete: {
        backgroundColor: 'red',
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 5,
        
    },
    btnSave: {
        backgroundColor: 'green',
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 5
    },
    



})
