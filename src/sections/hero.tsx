import { ArrowDown, Mouse } from "lucide-react";
import Beams from "@/components/Beams";
import Threads from "@/components/Threads";
import MyButton from "@/components/ui/mybutton";

const Hero = () => {
  return (
    <div className="min-h-screen w-full h-screen relative overflow-hidden bg-gradient-to-b from-black via-black/90 via-70% to-transparent">
      <div className="w-full h-screen absolute top-0 left-0 right-0 bottom-0 z-0">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>

      <div className="w-full h-screen absolute top-0 left-0 right-0 bottom-0 z-0">
        <Threads amplitude={1} distance={0} enableMouseInteraction={true} />
      </div>

      <div className="absolute inset-0" />

      <div className="relative z-10">
        <header className="flex items-start justify-between p-8 lg:p-12">
          <div className="flex flex-col">
            <h1
              className="text-4xl lg:text-5xl font-bold text-blue-900 aldercystamp"
            >
              HAMILTON
            </h1>
            <p className="text-xs lg:text-sm text-blue-900 tracking-widest mt-1">
              GRAPHIC DESIGNER
            </p>
          </div>

          <nav className="flex gap-3 lg:gap-4">
            <MyButton>graphic design</MyButton>
            <MyButton>layout design</MyButton>
            <MyButton>advertising</MyButton>
            <MyButton>branding</MyButton>
          </nav>
        </header>

        <div
          className="flex flex-col items-center justify-center px-8 lg:px-12"
          style={{ marginTop: "12vh" }}
        >
          <div className="text-center mb-8">
            <div className="inline-block px-6 py-2 text-sm lg:text-base text-blue-900 bg-white bg-opacity-50 backdrop-blur-sm rounded-full border border-blue-300 mb-8">
              curriculum vitae
            </div>

            <h2
              className="text-8xl lg:text-[12rem] xl:text-[14rem] font-bold text-blue-900 leading-none tracking-tight flourish"
            >
              portfol_o
            </h2>

            <p className="text-right text-blue-800 text-sm lg:text-base mt-4 mr-0 lg:mr-12 nunitosans">
              by Hamilton E
            </p>
          </div>

          <div className="flex flex-col items-center mt-20 lg:mt-32">
            <p className="text-white text-sm lg:text-base mb-2">
              space bar to scroll down
            </p>
            <Mouse className="text-white" />
            <div className="py-1"></div>
            <ArrowDown className="animate-bounce text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
