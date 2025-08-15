// npm i @codesandbox/sandpack-react

import { useEffect } from "react";
import Lookup from "../../data/Lookup";

const (messages, setMessages) = useContext(MessagesContext);

useEffect(()=>{
    if(messaages?.length>0) {
        const role=messages[messages?.length-1].role;
        if(role=='user') {
            GenerateAiCode();
        }
    }
}, [message])
// run this when there is message by user in chat view


const GenerateAiCode = async() => {
    const PROMPT=message[messages?.length-1]?.content+" "+Prompt.CODE_GEN_PROMPT;
    const result= await axios.post('/api/gen-ai-code', {
        prompt:PROMPT
    });
    console.log(result.data);
    const aiResp=result.data;

    const mergedFiles={...Lookup.DEFAULT_FILE,...aiResp?.files}
    setFiles(mergedFiles);
}


