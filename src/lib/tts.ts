/**
 * Browser TTS wrapper. Speaks posts via SpeechSynthesis.
 * Works in all modern browsers, no API keys needed.
 */

const VOICE_PREFS = [
	'Samantha', 'Karen', 'Moira', 'Daniel', 'Fiona', // macOS
	'Zira', 'David', 'Mark', // Windows
	'Google UK English Female', 'Google US English', // Chrome
];

function findVoice(): SpeechSynthesisVoice | null {
	const voices = speechSynthesis.getVoices();
	if (voices.length === 0) return null;
	for (const pref of VOICE_PREFS) {
		const match = voices.find((v) => v.name.includes(pref));
		if (match) return match;
	}
	return voices[0];
}

export function speak(text: string) {
	if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

	// Cancel any current speech
	speechSynthesis.cancel();

	const utterance = new SpeechSynthesisUtterance(text);
	utterance.rate = 0.95;
	utterance.pitch = 1.0;
	utterance.volume = 1.0;

	const voice = findVoice();
	if (voice) utterance.voice = voice;

	speechSynthesis.speak(utterance);
}

/** Check if TTS is supported */
export function ttsAvailable(): boolean {
	return typeof window !== 'undefined' && 'speechSynthesis' in window;
}
