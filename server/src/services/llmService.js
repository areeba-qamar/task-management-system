import Groq from 'groq-sdk';

export const generateResponse = async (messages) => {
    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
        timeout: 30000,
        maxRetries: 0
    });

    const completion = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL,
        messages,
        temperature: 0.7,
        max_completion_tokens: 1024
    });

    return completion.choices[0]?.message?.content ?? '';
};

export const generateStreamingResponse = async function* (messages) {
    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
        timeout: 30000,
        maxRetries: 0
    });

    const stream = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL,
        messages,
        temperature: 0.7,
        max_completion_tokens: 1024,
        stream: true
    });

    for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;

        if (content) {
            yield content;
        }
    }
};