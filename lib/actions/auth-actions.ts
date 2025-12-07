"use server"
// import the initalized auth earlier
import { auth } from "../auth"
import { headers } from "next/headers";
export const signup = async (email: string, password: string, name: string) => {
  const result = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
      callbackURL: "/dashboard",
    },
  });

  return result;
};


export const signin = async (email: string, password: string)=>{
    const result = await auth.api.signInEmail({
        body: {
            email,
            password,
            callbackURL: '/dashboard'   
        }
    })
    return result
}

export const signout = async () => {
    // you can get the headers by next headers
   const result = await auth.api.signOut({headers: await headers()});
   return result;
}