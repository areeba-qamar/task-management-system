import { estimateMessageTokens } from '../utils/tokenUtils.js';

const reservations = [];

export const enforceTokenBudget = (messages) => {
    const now = Date.now();

    const minuteMs = 60 * 1000;
    const dayMs = 24 * 60 * 60 * 1000;

    const maxInputTokens = Number(
        process.env.AI_MAX_INPUT_TOKENS ?? 3000
    );

    const maxOutputTokens = Number(
        process.env.AI_MAX_OUTPUT_TOKENS ?? 1500
    );

    const globalTPM = Number(
        process.env.AI_GLOBAL_TPM ?? 7000
    );

    const globalTPD = Number(
        process.env.AI_GLOBAL_TPD ?? 180000
    );

    const inputTokens = estimateMessageTokens(messages);

    if (inputTokens > maxInputTokens) {
        const error = new Error(
            'Conversation context is too large. Please start a new chat or shorten your message.'
        );

        error.status = 400;
        throw error;
    }

    const requiredTokens = inputTokens + maxOutputTokens;

    // Remove expired reservations
    while (
        reservations.length > 0 &&
        now - reservations[0].timestamp >= dayMs
    ) {
        reservations.shift();
    }

    let minuteUsage = 0;
    let dailyUsage = 0;

    for (const reservation of reservations) {
        dailyUsage += reservation.tokens;

        if (now - reservation.timestamp < minuteMs) {
            minuteUsage += reservation.tokens;
        }
    }

    if (minuteUsage + requiredTokens > globalTPM) {
        const error = new Error(
            'AI minute token budget reached. Please try again shortly.'
        );

        error.status = 429;
        throw error;
    }

    if (dailyUsage + requiredTokens > globalTPD) {
        const error = new Error(
            'AI daily token budget reached. Please try again later.'
        );

        error.status = 429;
        throw error;
    }

    const reservation = {
    timestamp: now,
    tokens: requiredTokens
};

reservations.push(reservation);

return reservation;
};

export const reconcileTokenUsage = (
    reservation, actualTokens
) => {
    if (
        !reservation ||
        !Number.isSafeInteger(actualTokens) ||
        actualTokens <= 0
    ) {
        return;
    }

    reservation.tokens = actualTokens;
};