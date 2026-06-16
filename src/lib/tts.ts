/**
 * Browser TTS wrapper. Speaks posts via SpeechSynthesis.
 * Works in all modern browsers, no API keys required.
 * Uses a queue so messages play in order without interrupting each other.
 */

const VOICE_PREFS = [
	'Samantha', 'Karen', 'Moira', 'Daniel', 'Fiona', // macOS
	'Zira', 'David', 'Mark', // Windows
	'Google UK English Female', 'Google US English', // Chrome
];

const queue: string[] = [];
let speaking = false;

function findVoice(): SpeechSynthesisVoice | null {
	const voices = speechSynthesis.getVoices();
	if (voices.length === 0) return null;
	for (const pref of VOICE_PREFS) {
		const match = voices.find((v) => v.name.includes(pref));
		if (match) return match;
	}
	return voices[0];
}

function playNext() {
	if (queue.length === 0) {
		speaking = false;
		return;
	}
	speaking = true;
	const text = queue.shift()!;

	const utterance = new SpeechSynthesisUtterance(text);
	utterance.rate = 0.95;
	utterance.pitch = 1.0;
	utterance.volume = 1.0;

	const voice = findVoice();
	if (voice) utterance.voice = voice;

	utterance.onend = () => playNext();
	utterance.onerror = () => playNext(); // skip on error, continue queue

	speechSynthesis.speak(utterance);
}

export function speak(text: string) {
	if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
	queue.push(text);
	if (!speaking) playNext();
}

/** Check if TTS is supported */
export function ttsAvailable(): boolean {
	return typeof window !== 'undefined' && 'speechSynthesis' in window;
}
