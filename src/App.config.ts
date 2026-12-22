import pkg from "../package.json";

export const configApp = {
  name: "voicecapture-react",
  packageManagers: ['pnpm', 'yarn', 'bun'] as const,
  npm: "https://www.npmjs.com/package/voicecapture-react",
  github: "https://github.com/react-a11y/voicecapture-react",
  appVersion: pkg.version,
  reactVersion: pkg.dependencies.react.replace('^', ''),
  stepsInstall: [
    {
      name: 'Install',
      language: 'bash',
      content: 'npm install voicecapture-react',
    },
    {
      name: 'Usage',
      language: 'tsx',
      content: `import { useState } from 'react';
import VoiceCapture from 'voicecapture-react';

function MyComponent() {
  const [start, setStart] = useState(false);
  const [transcript, setTranscript] = useState('');

  return (
    <>
      <button type="button" onClick={() => setStart(true)}>
        Start VoiceCapture
      </button>

      <VoiceCapture
        start={start}
        lang="en"
        mode="fullscreen"
        clipboard
        onVoiceTranscript={setTranscript}
        onDeactivate={() => setStart(false)}
      />

      {transcript && <p>{transcript}</p>}
    </>
  );
}`,
    },
  ],
}
