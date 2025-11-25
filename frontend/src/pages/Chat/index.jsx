import React, { useRef } from "react";
import { MessageCircle, FileText } from "lucide-react";
import MarkdownRenderer from "../../components/MarkdownRenderer";

const Chat = () => {
  const messagesEndRef = useRef(null);

  // Mock messages for UI showcase
  const mockMessages = [
    {
      question: "What's your recommended morning skincare routine?",
      isUser: true,
    },
    {
      answer: `## Morning Skincare Routine for Men

Based on your assessment, here's an ideal morning routine:

### Step 1: Cleanse
- Use a gentle **water-based cleanser**
- Focus on the T-zone (forehead, nose, chin)
- Rinse with lukewarm water

### Step 2: Tone
- Apply a **hydrating toner**
- Use upward strokes with a cotton pad

### Step 3: Moisturize
- Use a **lightweight facial moisturizer**
- Apply to face and neck

### Step 4: Sun Protection
- Apply **SPF 30+ sunscreen**
- Reapply every 2 hours if outdoors`,
      isUser: false,
    },
    {
      question: "What about evening routine?",
      isUser: true,
    },
    {
      answer: `## Evening Skincare Routine

### Step 1: Cleanse (Double Cleanse)
- Start with **oil cleanser** for makeup/sunscreen
- Follow with **water-based cleanser**

### Step 2: Exfoliate (2-3 times/week)
- Use a gentle **chemical exfoliant**
- Apply for 10 minutes, then rinse

### Step 3: Treatments
- Apply targeted **serums** for specific concerns
- Wait 2-3 minutes for absorption

### Step 4: Night Moisturizer
- Use a richer **night cream**
- This helps skin repair overnight`,
      isUser: false,
    },
  ];

  return (
    <div className="h-full flex flex-col bg-[#F8FAF5] pt-1">
      {/* Report Generation Button - Now at the top */}
      <div className="px-3 sm:px-4 md:px-6 py-1.5 sm:py-2">
        <div className="max-w-8xl mx-auto flex justify-end">
          <button
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-[#A2AA7B] text-white rounded-lg hover:bg-[#8A9665] transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg whitespace-nowrap"
            title="Report generation coming soon"
          >
            <FileText size={16} />
            <span className="hidden sm:inline">Generate Report</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div
          className="h-full px-3 sm:px-4 md:px-6 py-3 sm:py-4 overflow-y-auto"
          id="chat-messages"
        >
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
            {mockMessages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.isUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs sm:max-w-md md:max-w-2xl rounded-2xl p-3 sm:p-4 md:p-6 text-sm sm:text-base ${
                    message.isUser
                      ? "bg-[#A2AA7B] text-white shadow-lg"
                      : "bg-white text-gray-800 shadow-lg border-2 border-sage-100"
                  } ${message.isUser ? "rounded-tr-none" : "rounded-tl-none"} 
                  transform transition-all duration-200 hover:shadow-xl`}
                >
                  {message.question ? (
                    <div className="leading-relaxed overflow-wrap-break-word word-break break-word">
                      {message.question}
                    </div>
                  ) : (
                    <MarkdownRenderer content={message.answer} />
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Message Input - Static UI */}
      <div className="border-t border-sage-200 bg-white px-3 sm:px-4 md:px-6 py-3 sm:py-4 shadow-lg">
        <div className="w-full mx-auto">
          <form className="flex gap-2 sm:gap-3 items-center">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 p-2.5 sm:p-3 md:p-4 text-xs sm:text-sm border-2 border-sage-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-sage-500 bg-white transition-all duration-200"
              disabled
            />
            <button
              type="button"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 bg-[#A2AA7B] text-white rounded-xl hover:bg-[#8A9665] transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg flex-shrink-0"
              disabled
            >
              <MessageCircle size={18} />
              <span className="hidden sm:inline text-sm font-medium">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;