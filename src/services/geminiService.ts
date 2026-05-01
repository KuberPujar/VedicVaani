import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getVerseOfTheDay(language: Language) {
  const langMap: Record<Language, string> = {
    en: 'English',
    hi: 'Hindi',
    sa: 'Sanskrit',
    kn: 'Kannada',
    te: 'Telugu',
    ta: 'Tamil',
    ml: 'Malayalam'
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a inspiring verse from any Vedic text (Veda, Upanishad, or Purana). 
      Provide it in its original Sanskrit (transliterated if needed), and its translation in ${langMap[language]}.
      Also provide a brief 1-sentence explanation in ${langMap[language]}.
      Return as a JSON object with keys: "sanskrit", "translation", "source", "explanation".`,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching verse:", error);
    return {
      sanskrit: "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।",
      translation: language === 'hi' ? "असत्य से सत्य की ओर ले चलो। अंधकार से प्रकाश की ओर ले चलो।" : "Lead me from unreal to real. Lead me from darkness to light.",
      source: "Brihadaranyaka Upanishad",
      explanation: "A prayer for spiritual guidance and enlightenment."
    };
  }
}

export async function getVedicTextContent(titleEn: string, language: Language, chapter?: string) {
    const langMap: Record<Language, string> = {
      en: 'English',
      hi: 'Hindi',
      sa: 'Sanskrit',
      kn: 'Kannada',
      te: 'Telugu',
      ta: 'Tamil',
      ml: 'Malayalam'
    };
  
    const context = chapter ? `specifically focusing on "${chapter}"` : "providing a detailed summary and key verses";
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide structural content for "${titleEn}" ${context} in ${langMap[language]}. 
      For each key section, include:
      1. Original Sanskrit Slokas (verses) in Devanagari.
      2. Transliteration of the slokas.
      3. Word-for-word meaning in ${langMap[language]}.
      4. Comprehensive translation and philosophical explanation in ${langMap[language]}.
      Structure using Markdown with clear headings and formatting. Do not skip the actual slokas and their specific meanings. Provide at least 3-5 important slokas if the content is a full chapter/skanda.`,
    });
  
    return response.text;
}

export async function explainVedicConcept(concept: string, language: Language) {
    const langMap: Record<Language, string> = {
        en: 'English',
        hi: 'Hindi',
        sa: 'Sanskrit',
        kn: 'Kannada',
        te: 'Telugu',
        ta: 'Tamil',
        ml: 'Malayalam'
    };

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Explain the Vedic concept of "${concept}" in ${langMap[language]}. 
        Keep it concise and easy to understand for someone new to Vedic knowledge.`,
    });

    return response.text;
}
