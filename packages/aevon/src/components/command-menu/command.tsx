import type { Command } from "./types";

export const COMMANDS:Command[] =[
    {
        name:"new",
        description:"Start a new project",
        value:"/new",
        action:(ctx)=>{
            ctx.toast.show({message:"Starting a new conversation...",variant:"info"});
        }
    },
    {
        name:"models",
        description:"Select a model to use for your project",
        value:"/models",
        action:(ctx)=>{
            ctx.toast.show({message:"Model selection requested.",variant:"info"});
        }
    },
    {
        name:"agents",
        description:"List all agents and switch between them",
        value:"/agents",
        action:(ctx)=>{
            ctx.toast.show({message:"Agent list requested.",variant:"info"});
        }
    },
    {
        name:"sessions",
        description:"Browser all sessions",
        value:"/sessions",
        action:(ctx)=>{
            ctx.toast.show({message:"Session browser requested.",variant:"info"});
        }
    },
    {
        name:"theme",
        description:"Change the theme of the application",
        value:"/theme",
        action:(ctx)=>{
            ctx.toast.show({message:"Theme selection requested.",variant:"info"});
        }
    },
    {
        name:"login",
        description:"Login to your account",
        value:"/login",
        action:(ctx)=>{
            ctx.toast.show({message:"Sign-in requested.",variant:"success"});
        }
    },
    {
        name:"logout",
        description:"Logout from your account",
        value:"/logout",
        action:(ctx)=>{
            ctx.toast.show({message:"Sign-out requested.",variant:"success"});
        }
    },
    {
        name:"upgrade",
        description:"Upgrade your plan",
        value:"/upgrade",
        action:(ctx)=>{
            ctx.toast.show({message:"Plan upgrade requested.",variant:"info"});
        }
    },
    {
        name:"usage",
        description:"open billing portal in your browser",
        value:"/usage",
        action:(ctx)=>{
            ctx.toast.show({message:"Billing portal requested.",variant:"info"});
        }
    },
    {
        name:"exit",
        description:"Exit the application",
        value:"/exit",
        action:async (ctx)=> {
            const duration = 1000;
            ctx.toast.show({message:"Exiting the application...",variant:"info",duration});
            await new Promise<void>((resolve) => setTimeout(resolve, duration));
            ctx.exit();
        }
    }
]
