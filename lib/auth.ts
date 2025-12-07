import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import prisma from '@/lib/prisma'
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
    // where we going to store the data
    // pass the prisma client and what is your provider
    database: prismaAdapter(prisma, {provider: "postgresql"}),
    // enable sign up through email and password
    emailAndPassword: {
        enabled: true
    },
    // 
    socialProviders: {
        github: {
            clientId: "",
            clientSecret: ""
        },
        google: {
            clientId: "",
            clientSecret: ""
        },
        
    },
    // pass this if you are using better auth
    plugins: [nextCookies()]
})