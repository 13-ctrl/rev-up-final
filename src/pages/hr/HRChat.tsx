import AIChatbot from "@/components/dashboard/AIChatbot";

const HRChat = () => {
  return (
    <div className="h-[calc(100vh-8rem)] animate-fade-in">
      <AIChatbot isFloating={false} />
    </div>
  );
};

export default HRChat;
