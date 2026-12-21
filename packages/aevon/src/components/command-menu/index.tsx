import { COMMANDS } from "./command";
import { TextAttributes, type ScrollBoxRenderable } from "@opentui/core";
import {getFilteredCommands} from "./filter-command";
import type { RefObject } from "react";
import type { Command } from "./types";

const MAX_VISIBLE_ITEMS=8;

const COMMAND_COL_WIDTH = Math.max(...COMMANDS.map((cmd)=> cmd.name.length))+4;

type CommandMenuProps ={
    query: string;
    selectedIndex: number;
    scrollRef: RefObject<ScrollBoxRenderable | null>;
    onSelect: (index:number)=> void;
    onExecute: (command:string)=> void;
}

export function CommandMenu({
    query,
    selectedIndex,
    scrollRef,
    onSelect,
    onExecute
}: CommandMenuProps) {
    const filtered = getFilteredCommands(query);
    const visibleHeight = Math.min(MAX_VISIBLE_ITEMS, filtered.length);

    if(filtered.length === 0){
        return (
            <box paddingX={1}>
                <text attributes={TextAttributes.DIM}>No matching commands
                </text>
            </box>
        );
    }

    return (
        <scrollbox ref={scrollRef} height={visibleHeight}>
            {filtered.map((cmd,i)=> {
                const isSelected = i === selectedIndex;

                return (
                    <box
                    key={cmd.value}
                    flexDirection="row"
                    paddingX={1}
                    height={1}
                    overflow="hidden"
                    backgroundColor = {isSelected ? "#89B4FA" : undefined}
                    onMouseMove={()=> onSelect(i)}
                    onMouseDown={() => onExecute(cmd.value)}
                    >
                        <box width={COMMAND_COL_WIDTH} flexShrink={0}>
                            <text selectable={false} fg={isSelected ? "black" : "white"}>/{cmd.name}</text>
                        </box>
                    </box>
                )
            })}
        </scrollbox>
    )
}