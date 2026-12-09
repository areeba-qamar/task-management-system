import Groq from 'groq-sdk';
import { reconcileTokenUsage } from './tokenBudgetService.js';

export const generateResponse = async (messages, reservation) => {
    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
        timeout: 30000,
        maxRetries: 0
    });

    const completion = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL,
        messages,
        temperature: 0.7,
        max_completion_tokens: Number(
    process.env.AI_MAX_OUTPUT_TOKENS ?? 1500
)
    });

    reconcileTokenUsage(
    reservation,
    completion.usage?.total_tokens
);

    return completion.choices[0]?.message?.content ?? '';
};

export const generateStreamingResponse = async function* (messages, reservation) {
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
    const usage = chunk.usage ?? chunk.x_groq?.usage;

    if (usage) {
        reconcileTokenUsage(
            reservation,
            usage.total_tokens
        );
    }

    const content = chunk.choices[0]?.delta?.content;

    if (content) {
        yield content;
    }
}
};