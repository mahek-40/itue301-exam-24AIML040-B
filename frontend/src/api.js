const API=import.meta.env.VITE_API_URL||'http://localhost:5000';
export async function request(path,{token,...options}={}){
 const res=await fetch(`${API}${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{}) ,...(options.headers||{})}});
 const body=await res.json().catch(()=>({success:false,message:'Invalid server response'}));
 if(!res.ok){const e=new Error(body.message||'Request failed');e.status=res.status;throw e;}
 return body;
}
export {API};
