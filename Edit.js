import React,{useState} from 'react';
import { Alert, View, Button, Text, TextInput } from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Edit = ({navigation, route}) => {
  const[letter,setLetter] = useState(route.params.key);

    // const  [mydata, setMydata] = useState([]);

    const setData = async(value) => {
        await AsyncStorage.setItem("alphadata",value);
        navigation.navigate("Home");
    };

    return (
    <View style={{marginTop:40}}>
      <Text>Letter:</Text>
      <TextInput value={letter} maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
      <View style={{flexDirection:"row"}}>
        <View style={{margin:10,flex:1}}>
        <Button title='Save'
          onPress={()=>{
              let mydata = JSON.parse(route.params.datastring);
            let indexnum = 1;
            if(route.params.type=="Vowels") {
              indexnum = 0;
            }
            mydata[indexnum].data[route.params.index].key=letter;
            // let stringdata =JSON.stringify(mydata);
            // navigation.navigate("Home")
            setData(JSON.stringify(mydata));
          }
        }
        />
        </View>
        <View style={{margin:10,flex:1}}>
        <Button title='Delete'
          onPress={()=> {
              // let datastr = JSON.stringify(mydata);
              // let mydata = JSON.parse(route.params.datastring);
              // let indexnum = 1
              // if (route.params.type == "Vowels") {
              //     indexnum = 0;
              // }
              // mydata[indexnum].data.push(item);
              // let stringdata = JSON.stringify(mydata);
              // setData(stringdata);

            Alert.alert("Are you sure?",'', 
              [{text:'Yes', onPress:()=>{
                      let mydata = JSON.parse(route.params.datastring);  // 1. get the list first
                      let indexnum = 1;
                      if (route.params.type == 'Vowels') {
                          indexnum = 0;
                      }
                      mydata[indexnum].data.splice(route.params.index, 1); // 2. then delete
                      setData(JSON.stringify(mydata));                     // 3. then save and go Home
                  },
              },
              {text:'No'}])
          }
        }
        />
        </View>
      </View>
    </View>
  );
};

export default Edit;