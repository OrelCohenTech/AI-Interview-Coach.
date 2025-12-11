import React, { createContext, useState, useContext, ReactNode, useRef } from 'react';

// טיפוסים (Types) לשמירת נתונים
interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface AIContextType {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (userMessage: string) => Promise<void>;
  startInterview: (role: string, level: string) => Promise<void>;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

export const AIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState('');
  const [currentLevel, setCurrentLevel] = useState('');
  
  // מונים למעקב אחר מצב הראיון
  const questionCount = useRef(0);
  const topicIndex = useRef(0); // מונה נושאים
  
  // *** בנק השאלות המקצועי המורחב ***
  
  const QUESTIONS_BY_TOPIC = [
    // 0. שאלות טכניות כלליות / עקרונות (מתאים לכל תפקיד)
    (role) => `בהתחשב בעקרונות של ${role}, מהי הארכיטקטורה המועדפת עליך (Monolith, Microservices, Serverless) ומתי היית בוחר בכל אחת?`,
    (role) => `כיצד היית מבטיח קריאות ו-Maintainability בקוד בסיס גדול? תן דוגמה ל-Design Pattern שאתה משתמש בו.`,
    
    // 1. שאלות React/Frontend ספציפיות
    (role) => `אם אתה מפתח Frontend, הסבר את ההבדל בין useState ל-useReducer ב-React, ותאר תרחיש בו useReducer עדיף.`,
    (role) => `כיצד היית מטפל במצב של Memory Leaks באפליקציית React מודרנית?`,
    
    // 2. שאלות Backend / ביצועים
    (role) => `אם אתה מפתח Backend, תאר את ה-Request Lifecycle מהרגע שהמשתמש לוחץ על כפתור ועד שהוא מקבל את התשובה מהשרת.`,
    (role) => `תאר את הגישה שלך לאופטימיזציה של שאילתות מסד נתונים איטיות (SQL/NoSQL) בפרויקט קודם.`,

    // 3. שאלות Soft Skills / התנהגותיות
    (role) => `ספר לי על פעם שבה נאלצת להתמודד עם קונפליקט עם מפתח אחר בצוות לגבי החלטה טכנית. איך פתרתם את זה?`,
    (role) => `איך אתה מנהל תעדוף משימות כאשר יש לך מספר משימות קריטיות בו-זמנית?`,
  ];
  
  const FEEDBACK_STATEMENTS = [
    "תודה על התשובה המפורטת. נראה שיש לך הבנה טובה של האתגר.",
    "ההסבר שלך על הנושא היה ברור. בוא נעמיק רגע בנקודה טכנית קשורה.",
    "הגישה שהצגת הגיונית. בוא נבחן תרחיש קצה אחר.",
    "מעולה, זה מסכם את הנושא. אני רוצה להמשיך לנושא הבא.",
    "ניתוח מוצלח. אשמח לשמוע על זה יותר, אבל נמשיך הלאה כרגע.",
  ];

  // פונקציית הסימולציה - מחליפה את הקריאה ל-API
  const simulatedAIResponse = async (history: Message[]): Promise<string> => {
    // סימולציית המתנה
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    const fullRole = `${currentLevel} ${currentRole}`;

    if (history.length === 0) {
        // תשובה ראשונה (פתיחה)
        questionCount.current = 1;
        topicIndex.current = 0; // מתחילים משאלות כלליות
        return `שלום! אני המראיין הווירטואלי שלך. ראיתי שאתה מועמד למשרת ${fullRole}. בוא נתחיל בשאלה פשוטה: ספר לי קצת על עצמך ועל פרויקט מעניין שביצעת לאחרונה בטכנולוגיות הרלוונטיות לתפקיד זה.`;
    }

    // 1. בחירת פידבק (אקראי יותר)
    const feedback = FEEDBACK_STATEMENTS[Math.floor(Math.random() * FEEDBACK_STATEMENTS.length)];
    
    // 2. קידום נושא השאלה
    topicIndex.current = (topicIndex.current + 1) % QUESTIONS_BY_TOPIC.length;
    const nextQuestionTemplate = QUESTIONS_BY_TOPIC[topicIndex.current];
    const nextQuestion = nextQuestionTemplate(currentRole);
    
    questionCount.current++;
    
    // 3. החזרת פידבק + שאלה
    return `${feedback}\n\nשאלה מספר ${questionCount.current}: ${nextQuestion}`;
  };
  
  const sendMessage = async (userMessage: string) => {
    if (!userMessage.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prev => {
      const updatedMessages = [...prev, newUserMessage];
      generateAIResponse(updatedMessages);
      return updatedMessages;
    });
  };

  const generateAIResponse = async (currentMessages: Message[]) => {
    setIsLoading(true);
    
    const responseText = await simulatedAIResponse(currentMessages);

    const newAIMessage: Message = {
      id: Date.now() + 1,
      text: responseText,
      sender: 'ai',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, newAIMessage]);
    setIsLoading(false);
  }

  const startInterview = async (role: string, level: string) => {
    setCurrentRole(role);
    setCurrentLevel(level);
    setMessages([]);
    setIsLoading(true);
    questionCount.current = 0;
    topicIndex.current = 0; 
    
    const firstQuestion = await simulatedAIResponse([]);

    const initialMessage: Message = {
      id: 0,
      text: firstQuestion,
      sender: 'ai',
      timestamp: new Date(),
    };
    
    setMessages([initialMessage]);
    setIsLoading(false);
  };

  return (
    <AIContext.Provider value={{ messages, isLoading, sendMessage, startInterview }}>
      {children}
    </AIContext.Provider>
  );
};