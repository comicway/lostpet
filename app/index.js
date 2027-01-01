import { useState, useEffect } from "react";
import { View } from "react-native";
import { globalStyles } from "@/styles/globalStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppBar from "./AppBar/AppBar";
import FabMenu from "./FabMenu/FabMenu";
import mascotasMock from "./Utils/MockData.json";
import CardHome from "./CardHome/CardHome";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "/services/firebase.js";
import LoginApp from "./Login/LoginApp";

const HomePet = () => {
  const insets = useSafeAreaInsets();

  const [user, setUser] = useState(null);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setEmail(user.email);
        console.log("Autenticado:", user.uid, user.email);
      } else {
        console.log("No hay sesión");
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      {user ? (
        <>
          <View style={[{ paddingTop: insets.top }]}>
            <AppBar />
          </View>

          <View style={globalStyles.container}>
            {mascotasMock[0].pets.map((pet, index) => (
              <CardHome key={index} mascot={pet} />
            ))}
            <FabMenu />
          </View>
        </>
      ) : (
        <LoginApp />
      )}
    </>
  );
};

export default HomePet;
