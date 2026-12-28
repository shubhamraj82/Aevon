import type { Command } from "./types";

export const COMMANDS:Command[] =[
    {
        name:"new",
        description:"Start a new project",
        value:"/new",
    },
    {
        name:"models",
        description:"Select a model to use for your project",
        value:"/models",
    },
    {
        name:"agents",
        description:"List all agents and switch between them",
        value:"/agents",
    },
    {
        name:"sessions",
        description:"Browser all sessions",
        value:"/sessions",
    },
    {
        name:"theme",
        description:"Change the theme of the application",
        value:"/theme",
    },
    {
        name:"login",
        description:"Login to your account",
        value:"/login",
    },
    {
        name:"logout",
        description:"Logout from your account",
        value:"/logout",
    },
    {
        name:"upgrade",
        description:"Upgrade your plan",
        value:"/upgrade",
    },
    {
        name:"usage",
        description:"open billing portal in your browser",
        value:"/usage",
    },
    {
        name:"exit",
        description:"Exit the application",
        value:"/exit",
        action:(ctx)=> {
            ctx.exit();
        }
    }
]