// Word timings REBUILT from the real English voice (gTTS en, atempo 1.6):
// 14 words, voice 4.694s = 141 frames @30fps.
// Per-shot linear rescale of the shipped estimates onto measured line spans.
export const FPS = 30;
export const WORDS: [string, number, number][] = [["He", 0.0, 0.179], ["left", 0.179, 0.359], ["a", 0.359, 0.538], ["gap", 0.538, 0.718], ["between", 0.718, 1.077], ["every", 1.077, 1.614], ["rail.", 1.614, 1.793], ["His", 2.057, 2.321], ["boss", 2.321, 2.585], ["was", 2.585, 2.849], ["furious.", 2.849, 3.376], ["Then", 3.641, 3.904], ["summer", 3.904, 4.431], ["came.", 4.431, 4.694]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 6], [7, 9], [10, 10], [11, 13]];
export const SHOT_START: Record<string, number> = {"gap": 0, "rage": 62, "heat": 109};
export const SHOT_REAL: Record<string, number> = {"gap": 0.0, "rage": 2.057, "heat": 3.641};
export const WORDS_REAL = WORDS;
export const END_REAL = 4.694;
export const VOICE_END = 4.694;
export const OLD_TOTAL = 141;
export const WARP: [number, number][] = [[0, 0], [4.17, 4.17]];
export const warp = (t: number) => t;
