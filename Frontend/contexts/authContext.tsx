import { AuthContextProps, DecodedTokenProps,UserProps  } from "@/types";
import { createContext, ReactNode, useState } from "react";
import { useRouter } from "expo-router";
import { login } from "@/services/authService";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {jwtDecode} from "jwt-decode"

export const authContext=createContext<AuthContextProps>({
    token:null,
    user:null,
    signIn:async()=>{},
    signOut:async()=>{},
    signUp:async()=>{},
    updateToken:async()=>{}
})

export const AuthProvider=({children}:{children:ReactNode})=>{
    const [token,setToken]=useState<string|null>(null)
    const [user,setUser]=useState<UserProps|null>(null)
    const router=useRouter();

    const updateToken=async(token:string)=>{
        if(token){
            setToken(token)
            await AsyncStorage.setItem("token",token);

            //decode token(user)
            const decoded=jwtDecode<DecodedTokenProps>(token)
            console.log("decoded token: ", decoded)
            setUser(decoded.user)

        }
    }

    const signIn=async(email:string,password:string)=>{
        const response= await login(email,password)
        await updateToken(response.token);
        router.replace("/(main)/home")
    }
}