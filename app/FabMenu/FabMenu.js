import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "/services/firebase.js";

const FabMenu = () => {
  const [closefab, setClosefab] = useState(false);

  const goLoginApp = () => {
    router.push("/Login/LoginApp");
  };

  async function logout() {
    await signOut(auth);
    console.log("Sesión cerrada");
  }

  function handleFab() {
    setClosefab(!closefab);
  }

  const router = useRouter();

  const goRegisterPet = () => {
    router.push("/Register/RegisterPet");
  };

  const goRecentLocations = () => {
    router.push("/RecentLocations/RecentLocations");
  };

  const goHome = () => {
    router.push("/");
  };

  const goCodeQR = () => {
    router.push("/CodeQR/CodeQR");
  };

  return (
    <>
      {closefab == false && (
        <View
          style={{ position: "absolute", bottom: 0, right: 0, left: 0, top: 0 }}
        >
          <TouchableOpacity
            style={globalStyles.fabmenu}
            onPress={() => handleFab()}
          >
            <MaterialIcons name="add" size={24} color="#F1F3F4" />
          </TouchableOpacity>
          <Text style={[globalStyles.globotext, globalStyles.buttonText]}>
            ¡Agrega aquí a tu mascota!
          </Text>
        </View>
      )}
      {closefab && (
        <View
          style={{ position: "absolute", bottom: 0, right: 0, left: 0, top: 0 }}
        >
          <TouchableOpacity
            style={[globalStyles.menuitem, { bottom: 100 }]}
            onPress={goRegisterPet}
          >
            <Text style={globalStyles.buttonText}>Agregar Mascota</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[globalStyles.menuitem, { bottom: 160 }]}
            onPress={goCodeQR}
          >
            <Text style={globalStyles.buttonText}>Ver Código Qr</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[globalStyles.menuitem, { bottom: 220 }]}
            onPress={goRecentLocations}
          >
            <Text style={globalStyles.buttonText}>Ubicaciones recientes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[globalStyles.menuitem, { bottom: 280 }]}
            onPress={goHome}
          >
            <Text style={globalStyles.buttonText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[globalStyles.menuitem, { bottom: 340 }]}
            onPress={async () => {
              await logout();
              router.push("/");
            }}
          >
            <Text style={globalStyles.buttonText}>Salir</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={globalStyles.fabclose}
            onPress={() => handleFab()}
          >
            <MaterialIcons name="close" size={24} color="#F1F3F4" />
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

export default FabMenu;
