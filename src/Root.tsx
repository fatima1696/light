import React from "react";
import { Composition } from "remotion";
import { lightSpeedConfig } from "./lightspeed/LightSpeed";

export const Root: React.FC = () => <Composition {...lightSpeedConfig} />;
