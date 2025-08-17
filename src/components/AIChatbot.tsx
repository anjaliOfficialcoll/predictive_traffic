import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User, 
  Navigation, 
  Clock, 
  AlertTriangle,
  MapPin,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { ChatMessage, TrafficData, Route } from '../types/traffic';

interface AIChatbotProps {
  trafficData: TrafficData[];
  routes: Route[];
}

const AIChatbot: React.FC<AIChatbotProps> = ({ trafficData, routes }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      message: 'Hi! I\'m your AI travel assistant. I can help you with traffic updates, route suggestions, and travel planning. How can I assist you today?',
      timestamp: new Date(),
      suggestions: [
        'What\'s the traffic like right now?',
        'Find me the fastest route',
        'Any incidents on my usual route?',
        'When should I leave to avoid traffic?'
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    let suggestions: string[] = [];

    if (lowerMessage.includes('traffic') || lowerMessage.includes('congestion')) {
      const heavyTrafficAreas = trafficData.filter(t => t.congestionLevel === 'heavy' || t.congestionLevel === 'severe');
      if (heavyTrafficAreas.length > 0) {
        response = `Current traffic conditions:\n\n${heavyTrafficAreas.map(area => 
          `🔴 ${area.location}: ${area.congestionLevel} traffic (${area.speed} mph)`
        ).join('\n')}\n\nI recommend avoiding these areas if possible.`;
      } else {
        response = '✅ Traffic is flowing smoothly across the city! Average speeds are good on all major routes.';
      }
      suggestions = ['Show me alternative routes', 'When will traffic improve?', 'Best time to travel?'];
    }
    
    else if (lowerMessage.includes('route') || lowerMessage.includes('fastest') || lowerMessage.includes('best way')) {
      const bestRoute = routes.sort((a, b) => a.estimatedTime - b.estimatedTime)[0];
      response = `🚗 I recommend the **${bestRoute.name}**:\n\n` +
                `📍 Distance: ${bestRoute.distance} miles\n` +
                `⏱️ Estimated time: ${bestRoute.estimatedTime} minutes\n` +
                `🚦 Traffic level: ${bestRoute.congestionLevel}\n\n` +
                `${bestRoute.aiOptimized ? '🤖 This route is AI-optimized for current conditions!' : ''}`;
      suggestions = ['Show me alternatives', 'Any incidents on this route?', 'Traffic predictions?'];
    }
    
    else if (lowerMessage.includes('incident') || lowerMessage.includes('accident') || lowerMessage.includes('alert')) {
      response = '🚨 Current incidents:\n\n' +
                '• Multi-vehicle accident on Downtown Main St (High severity)\n' +
                '• Lane closure on Highway 101 for maintenance (Medium severity)\n' +
                '• Heavy traffic near Central Park due to event (Medium severity)\n\n' +
                'I\'ll notify you of any updates to these situations.';
      suggestions = ['Find alternate routes', 'How long until cleared?', 'Set up alerts'];
    }
    
    else if (lowerMessage.includes('time') || lowerMessage.includes('when') || lowerMessage.includes('leave')) {
      response = '⏰ **Optimal departure times:**\n\n' +
                '🌅 **Morning commute:** Leave by 7:45 AM to avoid peak traffic\n' +
                '🌆 **Evening commute:** Leave after 6:30 PM for lighter traffic\n\n' +
                '📊 Based on historical data, you could save 10-15 minutes by adjusting your departure time.';
      suggestions = ['Set departure reminder', 'Check weekend traffic', 'Plan return trip'];
    }
    
    else if (lowerMessage.includes('weather') || lowerMessage.includes('rain') || lowerMessage.includes('snow')) {
      response = '🌤️ Current weather conditions are good for driving.\n\n' +
                '• Temperature: 72°F\n' +
                '• Visibility: 8.5 miles\n' +
                '• No precipitation expected\n\n' +
                'Weather should not impact your travel plans today.';
      suggestions = ['Check traffic anyway', 'Plan for tomorrow', 'Set weather alerts'];
    }
    
    else if (lowerMessage.includes('parking') || lowerMessage.includes('park')) {
      response = '🅿️ **Parking suggestions:**\n\n' +
                '• Downtown: 78% capacity, $12/hour\n' +
                '• Business District: 45% capacity, $8/hour\n' +
                '• Near transit: 23% capacity, $5/hour\n\n' +
                'I recommend booking a spot in advance for guaranteed parking.';
      suggestions = ['Book parking spot', 'Find cheaper options', 'Public transport instead?'];
    }
    
    else if (lowerMessage.includes('public') || lowerMessage.includes('transit') || lowerMessage.includes('subway') || lowerMessage.includes('bus')) {
      response = '🚇 **Public transport options:**\n\n' +
                '• Subway: 15 min faster than driving during peak hours\n' +
                '• Bus: Regular service, slight delays due to traffic\n' +
                '• Light rail: On schedule, good alternative\n\n' +
                'Given current traffic, public transport might save you time!';
      suggestions = ['Show transit routes', 'Compare costs', 'Real-time schedules'];
    }
    
    else if (lowerMessage.includes('fuel') || lowerMessage.includes('gas') || lowerMessage.includes('cost')) {
      response = '⛽ **Cost-efficient travel:**\n\n' +
                '• Most fuel-efficient route: Highway Route (saves $2.30)\n' +
                '• Current gas prices: $3.45/gallon average\n' +
                '• Eco-friendly tip: Maintain steady speeds for better mileage\n\n' +
                'The scenic route uses 15% more fuel but offers a stress-free drive.';
      suggestions = ['Find cheapest gas stations', 'Eco-friendly routes', 'Carpool options'];
    }
    
    else {
      response = 'I can help you with:\n\n' +
                '🚗 **Traffic & Routes:** Real-time conditions and optimal paths\n' +
                '⏰ **Timing:** Best departure times and travel duration\n' +
                '🚨 **Incidents:** Accidents, construction, and alerts\n' +
                '🌤️ **Weather:** Impact on your travel plans\n' +
                '🅿️ **Parking:** Availability and pricing\n' +
                '🚇 **Public Transport:** Alternative travel options\n\n' +
                'What would you like to know?';
      suggestions = [
        'Current traffic conditions',
        'Best route to downtown',
        'Any road closures?',
        'Parking availability'
      ];
    }

    return {
      id: Date.now().toString(),
      type: 'bot',
      message: response,
      timestamp: new Date(),
      suggestions
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      message: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 bg-white rounded-lg shadow-2xl border z-50 transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">AI Travel Assistant</h3>
            <p className="text-xs opacity-90">Always here to help</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-white/20 rounded"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 h-96">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-blue-100' : 'bg-purple-100'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Bot className="w-4 h-4 text-purple-600" />
                    )}
                  </div>
                  <div className={`rounded-lg p-3 ${
                    message.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm whitespace-pre-line">{message.message}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Suggestions */}
            {messages.length > 0 && messages[messages.length - 1].type === 'bot' && messages[messages.length - 1].suggestions && (
              <div className="flex flex-wrap gap-2 mt-2">
                {messages[messages.length - 1].suggestions!.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about traffic, routes, or travel tips..."
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AIChatbot;