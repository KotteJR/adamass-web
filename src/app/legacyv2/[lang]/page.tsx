import { Aws } from "@legacy/components/sections/Aws";
import { ClosingBackdrop } from "@legacy/components/sections/ClosingBackdrop";
import { EndScreen } from "@legacy/components/sections/EndScreen";
import { FourWays } from "@legacy/components/sections/FourWays";
import { Hero } from "@legacy/components/sections/Hero";
import { Process } from "@legacy/components/sections/Process";
import { Statement } from "@legacy/components/sections/Statement";
import { Work } from "@legacy/components/sections/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <FourWays />
      <Work />
      <Aws />
      <ClosingBackdrop>
        <Process />
        <EndScreen />
      </ClosingBackdrop>
    </>
  );
}
