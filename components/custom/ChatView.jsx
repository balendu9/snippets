// this is where your main chat area is, the left side as seen in bolt.new
// user write their request, then the response is shown that
// small text on the left and codeview on the right side will show code
// code area has code and preview area

// here will call the ai for response
// need to import the Prompt.jsx

const GetAiResponse=async()=> {
    setLoading(true);
    const PROMPT = JSON.stringify(message)+Prompt.CHAT_PROMPT;
    const result = await axios.post('/api/ai-chat', {
        prompt: PROMPT
    });
    console.log(result.data.result);
    setMessage(prev=>[...prev, {
        role: 'ai',
        content: result.data.result
    }])
    setLoading(false);
}


const onGenerate=(input)=>{
    setMessage(prev=>[...prev,{
        role:'user',
        content:input
    }])
}



