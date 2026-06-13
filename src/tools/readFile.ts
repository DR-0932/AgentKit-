import {readFile} from "fs/promises";
import type { ToolDefinition,ToolRunner } from "../types";

export const readFileTool: ToolDefinition={
    name:"readFIle",
    description:
    "read the full content of a file and returns it as text. Ue this when you need to see what is insiside a file.",

    parameters:{
        type:"object",
        properties:{
            filePath:{
                type:"string",
                description:"the path to the file you want to read."
            },
        },
        required:["filePath"],
    },
};

export const runReadFile: ToolRunner =async(input)=>{
  
    const filePath = input.filePath as string;
    if(!filePath) return "error:filepath is required";

    try{
        const content = await readFile(filePath,"utf-8")
        return content;
    }catch(err){
        return `Error reading file: ${err instanceof Error ? err.message : String(err)}`;
    }
};