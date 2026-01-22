import { StyleSheet, View } from "react-native";
import Btn from "./Btn";

export default function NavBotones({ mod, setMod, fav, setFav, save, setSave }) {
    
  return (
    <>
        <View style={styles.container}>
            <View style={styles.nav_header}>
                <Btn 
                stilo={styles.header_btn} 
                title={fav? "★" : "☆"}
                onPres={() => setFav(!fav)}
                />
                <Btn 
                stilo={mod ? styles.header_btn : styles.header_btn_act}
                onPres={() => setMod((prev) => !prev)}
                
                />
                <Btn 
                stilo={[
                    styles.header_btn,
                    save === "home" && styles.active
                    ]}
                onPres={() => setSave("favorite")}
                />
                <Btn 
                stilo={[
                styles.header_btn,
                save === "favorite" && styles.active
                ]}
                onPres={() => setSave("home")}
                />
            </View>
            <View>
                <View>
                    <Btn stilo={styles.circle}/>

                </View>
            </View>
        </View>
        
    </>
  )
}

const styles = StyleSheet.create({
    container: {
        display: "flex",
        gap: 5,
        padding: 8,
        width: "90%"
    },
    circle: {
        backgroundColor: "gray",
        width: 50,
        height: 50,
        borderRadius: "50%",
    },
    nav_header: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        width: "90%",
    },
    main_header: {
        display: "flex",
        flexDirection: "row",
    },
    header_btn: {
        width: 40,
        height: 20,
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        borderRadius: 6
    },
    header_btn_act: {
        width: 40,
        height: 20,
        textAlign: "center",
        backgroundColor: "#f5a30c",
        border: "1px solid #b88f09", 
        borderRadius: 6
    },
    active: {
    borderWidth: 2,
    borderColor: "#000",
  },
})

