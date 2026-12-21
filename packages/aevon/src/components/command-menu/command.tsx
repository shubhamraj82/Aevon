import type { Command } from "./types";

export const COMMANDS:Command[] =[
    {
        name:"new",
        description:"Start a new project",
        value:"/new",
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