/**
 * Arithmetic Coding Implementation
 * Based on Information Theory principles for lossless data compression
 */

/**
 * Calculate character frequencies and probabilities from input string
 * @param {string} input - The input string to analyze
 * @returns {Object} Object containing frequencies, probabilities, and sorted characters
 */
export const calculateProbabilities = (input) => {
    if (!input || input.length === 0) {
        return {
            frequencies: {},
            probabilities: {},
            characters: [],
            totalLength: 0,
        };
    }

    const frequencies = {};
    const totalLength = input.length;

    // Count character frequencies
    for (const char of input) {
        frequencies[char] = (frequencies[char] || 0) + 1;
    }

    // Calculate probabilities
    const probabilities = {};
    Object.entries(frequencies).forEach(([char, freq]) => {
        probabilities[char] = freq / totalLength;
    });

    // Sort characters for consistent cumulative distribution
    const characters = Object.keys(frequencies).sort();

    return {
        frequencies,
        probabilities,
        characters,
        totalLength,
    };
};

/**
 * Calculate cumulative probability distribution
 * @param {Object} probabilities - Character probabilities
 * @param {Array} characters - Sorted character list
 * @returns {Object} Cumulative distribution with Range_low and Range_high
 */
export const calculateCumulativeDistribution = (probabilities, characters) => {
    const cumulativeDistribution = {};
    let cumulativeProb = 0;

    characters.forEach((char) => {
        const prob = probabilities[char];
        cumulativeDistribution[char] = {
            Range_low: cumulativeProb,
            Range_high: cumulativeProb + prob,
            probability: prob,
        };
        cumulativeProb += prob;
    });

    return cumulativeDistribution;
};

/**
 * Perform arithmetic coding on the input string
 * @param {string} input - The input string to encode
 * @param {Object} cumulativeDistribution - The cumulative probability distribution
 * @returns {Object} Object containing interval log and final code
 */
export const performArithmeticCoding = (input, cumulativeDistribution) => {
    if (!input || input.length === 0) {
        return {
            intervalLog: [],
            finalCode: null,
            finalLow: 0,
            finalHigh: 1,
        };
    }

    let low = 0.0;
    let high = 1.0;
    let range = 1.0;
    const intervalLog = [];

    // Log initial state
    intervalLog.push({
        step: 0,
        character: 'START',
        low: low.toFixed(10),
        high: high.toFixed(10),
        range: range.toFixed(10),
    });

    // Process each character
    for (let i = 0; i < input.length; i++) {
        const char = input[i];
        const { Range_low, Range_high } = cumulativeDistribution[char];

        // Update interval
        const newLow = low + range * Range_low;
        const newHigh = low + range * Range_high;
        range = newHigh - newLow;

        low = newLow;
        high = newHigh;

        // Log step
        intervalLog.push({
            step: i + 1,
            character: char,
            low: low.toFixed(10),
            high: high.toFixed(10),
            range: range.toFixed(10),
            Range_low: Range_low.toFixed(10),
            Range_high: Range_high.toFixed(10),
        });
    }

    // Generate final code (midpoint of final interval)
    const finalCode = (low + high) / 2;

    return {
        intervalLog,
        finalCode,
        finalLow: low,
        finalHigh: high,
    };
};

/**
 * Complete arithmetic coding workflow
 * @param {string} input - The input string to encode
 * @returns {Object} Complete arithmetic coding result
 */
export const arithmeticCode = (input) => {
    const { frequencies, probabilities, characters, totalLength } =
        calculateProbabilities(input);

    if (characters.length === 0) {
        return {
            frequencies,
            probabilities,
            characters,
            totalLength,
            cumulativeDistribution: {},
            intervalLog: [],
            finalCode: null,
            finalLow: 0,
            finalHigh: 1,
        };
    }

    const cumulativeDistribution = calculateCumulativeDistribution(
        probabilities,
        characters
    );

    const { intervalLog, finalCode, finalLow, finalHigh } =
        performArithmeticCoding(input, cumulativeDistribution);

    return {
        frequencies,
        probabilities,
        characters,
        totalLength,
        cumulativeDistribution,
        intervalLog,
        finalCode,
        finalLow,
        finalHigh,
    };
};
