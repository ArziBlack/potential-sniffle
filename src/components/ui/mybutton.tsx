import { Button } from "./button";

const MyButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <Button className="px-5 py-2 text-sm hover:rounded-sm lg:text-base hover:text-white text-blue-900 overflow-hidden group backdrop-blur-sm rounded-full border border-blue-300 transition-all hover:bg-blue-100 ronktulokitrial">
      <span className="-translate-x-full group-hover:translate-x-0 absolute inset-0 bg-blue-500 duration-500 ease-out"></span>
      <span className="relative z-10">{children}</span>
    </Button>
  );
};

export default MyButton;
