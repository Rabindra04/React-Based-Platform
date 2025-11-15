// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth/cordova";
import { signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyATweibTIXGGmPGxp77kMGDP4_EfcAvmy0",
  authDomain: "netflix-6da0d.firebaseapp.com",
  databaseURL: "https://netflix-6da0d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "netflix-6da0d",
  storageBucket: "netflix-6da0d.firebasestorage.app",
  messagingSenderId: "611745433083",
  appId: "1:611745433083:web:3228ba06c4db881236375e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup =async(name,email,password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
        await addDoc(collection(db,"user"),{
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch(error){
        console.log(error);
         toast.error(error.code.split('/')[1].split('-').join(" "));
    }

}
const login = async (email,password)=>{
    try {
        signInWithEmailAndPassword(auth,email,password);
        
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));   
    }
     
}
const logout=()=>{
    signOut(auth);
}

export{auth,db,login,signup,logout};