import type { KeyBinding } from "@opentui/core";
import { EmptyBorder } from "./border";
import { StatusBar } from "./status-bar";

type props={
    onSubmit: (text: string) => void;
    disabled?:boolean;
}

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] =[
    {name:"return", action:"submit"},
    {name:"n", ctrl:true, action:"newline"},
]

export function InputBar({onSubmit,disabled=false}:props) {
    return (
        <box width="100%" alignItems="center">
            <box
            border={["left"]}
            borderColor="cyan"
            customBorderChars={{
                ...EmptyBorder,
                vertical:"|",
                bottomLeft:"╵",
            }}
            width="100%"
            >
                <box
                position="relative"
                justifyContent="center"
                paddingX={2}
                paddingY={1}
                backgroundColor="#1A1A2A"
                width="100%"
                gap={1}
                >
                    <textarea
                    focused={!disabled}
                    keyBindings={TEXTAREA_KEY_BINDINGS}
                    placeholder="Type your command here..."
                    />
                    <StatusBar/>
                </box>
            </box>
        </box>
    )
}
