import Groq from 'groq-sdk';
import { reconcileTokenUsage } from './tokenBudgetService.js';

export const generateStreamingResponse = async function* (messages, reservation, signal) {
    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
        timeout: 30000,
        maxRetries: 0
    });

    const stream = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL,
        messages,
        temperature: 0.7,
         max_completion_tokens: Number(
        process.env.AI_MAX_OUTPUT_TOKENS ?? 1500
    ),
    stream: true
}, { signal });

    let finishReason;

for await (const chunk of stream) {
    const usage = chunk.usage ?? chunk.x_groq?.usage;

    if (usage) {
        reconcileTokenUsage(
            reservation,
            usage.total_tokens
        );
    }

    const choice = chunk.choices[0];

    if (choice?.finish_reason) {
        finishReason = choice.finish_reason;
    }

    if (choice?.delta?.content) {
        yield choice.delta.content;
    }
}

if (finishReason === 'length') {
    const error = new Error(
        'Response length limit reached. Try asking a more specific question.'
    );
    error.code = 'AI_RESPONSE_TRUNCATED';
    throw error;
}
};