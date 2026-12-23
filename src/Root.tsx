import "./index.css";
import { MyComposition } from "./Composition";
import {
  ResidenceAndCitizenshipTestComposition,
  TypographyTestComposition,
  VisualComponentsTestComposition,
} from "./compositions";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <TypographyTestComposition />
      <VisualComponentsTestComposition />
      <ResidenceAndCitizenshipTestComposition />
    </>
  );
};
