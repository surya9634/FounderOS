import { AnimatedAIChat } from "@/components/ui/animated-ai-chat"

const ChatDemo = () => {
  return (
    <div className="flex w-screen overflow-x-hidden">
      <AnimatedAIChat onSubmit={(val) => console.log("Demo Submit:", val)} />
    </div>
  );
};

// IMPORTANT:
// format of the export MUST be export default { DemoOneOrOtherName }
// if you don't do this, the demo will not be shown
export default { ChatDemo };
