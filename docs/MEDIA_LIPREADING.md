# Consented media & lip-reading aid (v4)

## What Nexus does
- Loads a **local** video in your browser after consent + rights checkboxes. Nexus does not upload it.
- Extracts a mouth-area frame strip (lower-centre guide crop) and a mouth-movement score.
- Parses SRT/VTT subtitles or aligns a pasted transcript to the video duration.
- Optional browser speech recognition for consented audio; some browsers use a cloud recognizer, so local Whisper/faster-whisper is the private route.
- Exports analysis JSON with uncertainty.
- Adds a media signal to the graph **only after human validation**.

## What Nexus refuses
No identification. No face embeddings or biometric templates. No tracking a person across videos. No covert recording, workplace monitoring, law-enforcement framing or surveillance of private people. MediaPipe landmarks, if you connect them locally, are for mouth crop/activity only.

## Models and licences
- Built-in fallback: subtitle/transcript alignment + mouth movement. It does **not** recognize words from lips alone.
- Whisper/faster-whisper: local audio transcription when sound exists; check checkpoint licence.
- Auto-AVSR: Apache-2.0 code, but pretrained weights/data carry research/non-commercial restrictions; not bundled.
- AV-HuBERT: non-commercial research licence; not bundled.
- LipNet: constrained GRID command research; not general speech.
- MediaPipe Face Landmarker: Apache-2.0 landmarks only, not words.

## Accuracy truth
Best public visual-only lip-reading research still gets about **1 in 5 words wrong** on clean, frontal, English TED/BBC benchmark video. Real video is worse: French and other languages, accents, profile angle, masks, low light, distance, low frame rate, overlapping speakers and homophenes (p/b/m look alike) all degrade results. Audio-visual scores near 1% WER mostly measure the microphone, not the lips.

Never present lip-reading output as evidence, subtitles of record, or proof of what someone said. Show uncertainty, keep alternatives, and validate with audio/subtitles/human review.
