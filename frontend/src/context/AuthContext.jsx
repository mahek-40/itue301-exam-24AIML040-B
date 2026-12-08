import {createContext,useContext,useMemo,useState} from 'react';
import {request} from '../api';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [session,setSession]=useState(()=>{try{return JSON.parse(localStorage.getItem('medislot-session'))||null}catch{return null}});
 const login=async(credentials)=>{const r=await request('/api/v1/auth/login',{method:'POST',body:JSON.stringify(credentials)});const s={...r.data.user,token:r.data.token};localStorage.setItem('medislot-session',JSON.stringify(s));setSession(s);return s;};
 const register=async(data)=>{const r=await request('/api/v1/auth/register',{method:'POST',body:JSON.stringify(data)});const s={...r.data.user,token:r.data.token};localStorage.setItem('medislot-session',JSON.stringify(s));setSession(s);return s;};
 const logout=()=>{localStorage.removeItem('medislot-session');setSession(null);};
 const value=useMemo(()=>({user:session,token:session?.token,role:session?.role,login,register,logout}),[session]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
