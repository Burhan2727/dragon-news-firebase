import React, { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import app from "../firebase/firebase.config";
export const AuthContext = createContext();
const AuthProvider = ({children}) => {
    const auth = getAuth(app);
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(true);
  // console.log(user, loading)
//   register-------------------
  const createUser = (email, password)=>{
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password)
  }
//   sign in ----------------
const signIn = (email, password)=>{
  setLoading(true)
    return signInWithEmailAndPassword(auth, email, password)
}
// updated user---------------
const updateUser = (updatedObj)=>{
  return updateProfile(auth.currentUser, updatedObj)
}
//   log out------------------
const logOut = ()=>{
    return signOut(auth)
}
//   observer-------------------
useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
        setUser(currentUser)
        setLoading(false)
    })
    return ()=>{
        unsubscribe()
    }
}, [])
// context object value---------------
  const authData = {
    user,
    setUser,
    createUser,
    signIn,
    updateUser,
    logOut,
    loading,
    setLoading
  }
  return <AuthContext value={authData}>
    {children}
  </AuthContext>;
};

export default AuthProvider;
