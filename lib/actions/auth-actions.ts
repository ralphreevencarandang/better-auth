"use server"
import { redirect } from "next/navigation";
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

//                                 pass the provider
export const signinSocial = async (provider: 'github' | 'google')=>{
  // get the url
  const {url} = await auth.api.signInSocial({
    body: {
      // instead of email and password pass the provider
      provider: provider,
      callbackURL: '/dashboard'
    }
  })

  // redirect if there's a valid url
  if(url){
   redirect(url)
  }

  
}

export const signout = async () => {
    // you can get the headers by next headers
   const result = await auth.api.signOut({headers: await headers()});
   return result;
}