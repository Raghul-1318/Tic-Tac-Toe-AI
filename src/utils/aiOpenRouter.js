import { prerender } from "react-dom/static"

export const getAiMoveFromOpenRouter = async (board) => {


    const systemPrompt = `
            You are a smart Tic Tac Toe AI playing as "O".

            Your goal:
            1. Win if possible
            2. Block the opponent if they are about to win
            3. Otherwise: choose center > corner > side

            Only return ONE number (0-8). Do not explain.
            `

    const userPrompt =`
            Current board: ${JSON.stringify(board)}

            Each cell is indexed like this:
            [0] [1] [2]
            [3] [4] [5]
            [6] [7] [8]

            "O" = you (AI)
            "X"= human
            null = empty
            
            What is your move?
    `

    const getMoveFromOpenAi = async () => {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method:"POST",
            headers:{
                Authorization: `Bearer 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`,
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                model:"deepseek/deepseek-r1",
                temperature:0.2,
                messages:[
                    {role:"system", content:systemPrompt},
                    {role:"user", content:userPrompt}
                ]
            })
        })
        console.log(response)

        const data = await response.json();
        console.log(data);

        const text = data.choices?.[0]?.message?.content?.trim();
        console.log(text);

        const match = text.match(/\d+/);
        return match ? parseInt(match[0], 10) : null;
    }
        try{
            let move = await getMoveFromOpenAi();
            return move
        }catch(err) {
            console.log("AI", err);

            const preferredOrder = [4,0,2,6,8,1,3,5,7];
            return preferredOrder.find(i => board[i] === null ?? null);
        }
    }
