import React from 'react';
import { Composition } from 'remotion';
import { LightSpeed } from './LightSpeed';

// Sum the frame durations of all your scenes/clips
const SCENE_DURATIONS = [180, 240, 270, 210]; // Replace with your actual scene frame counts
const TOTAL_FRAMES = SCENE_DURATIONS.reduce((sum, frames) => sum + frames, 0);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LightSpeed"
      component={LightSpeed}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
