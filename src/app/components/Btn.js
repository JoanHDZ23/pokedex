import { Pressable } from "react-native"

function Btn({ title, stilo, onPres, onLongPres }) {
  return (
    <>
    <Pressable 
    style={stilo}
    onPress={onPres}
    onLongPress={onLongPres}
    >
        {title}
    </Pressable>
    </>
  )
}

export default Btn