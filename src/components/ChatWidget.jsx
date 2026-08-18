import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hi! I'm Kartikey. Feel free to ask me anything about my portfolio or experience!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.text,
          history: messages.slice(1) // exclude the initial greeting from history for brevity, or include it
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'model', text: data.text }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later or reach out via my contact links!" }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 px-6 py-4 rounded-full bg-brand-accent text-white shadow-lg hover:shadow-xl transition-all z-50 flex items-center justify-center gap-2 font-medium ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={24} />
        <span>Chat now</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] max-h-[80vh] bg-brand-bg border border-brand-border rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-brand-border bg-brand-bg/80 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white font-bold">
                  K
                </div>
                <div>
                  <h3 className="font-semibold text-brand-text">Kartikey AI</h3>
                  <p className="text-xs text-brand-muted">Ask me anything!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-brand-border rounded-full text-brand-muted hover:text-brand-text transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] p-3 rounded-2xl text-sm overflow-hidden ${
                      msg.role === 'user'
                        ? 'bg-brand-accent text-white rounded-br-sm'
                        : 'bg-brand-border text-brand-text rounded-bl-sm'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="markdown-body text-sm leading-relaxed overflow-x-auto">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            code({ node, inline, className, children, ...props }) {
                              const match = /language-(\w+)/.exec(className || '');
                              return !inline && match ? (
                                <div className="my-2 rounded-md overflow-hidden text-xs">
                                  <SyntaxHighlighter
                                    {...props}
                                    children={String(children).replace(/\n$/, '')}
                                    style={vscDarkPlus}
                                    language={match[1]}
                                    PreTag="div"
                                  />
                                </div>
                              ) : (
                                <code {...props} className="bg-black/20 text-brand-accent px-1 py-0.5 rounded font-mono text-xs">
                                  {children}
                                </code>
                              );
                            },
                            p({ children }) { return <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>; },
                            ul({ children }) { return <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>; },
                            ol({ children }) { return <ol className="list-decimal pl-5 mb-3 space-y-1">{children}</ol>; },
                            li({ children }) { return <li className="leading-relaxed">{children}</li>; },
                            h1({ children }) { return <h1 className="text-lg font-bold mb-2 mt-4 first:mt-0">{children}</h1>; },
                            h2({ children }) { return <h2 className="text-base font-bold mb-2 mt-3 first:mt-0">{children}</h2>; },
                            h3({ children }) { return <h3 className="font-bold mb-2 mt-2 first:mt-0">{children}</h3>; },
                            a({ href, children }) {
                              return <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline">{children}</a>;
                            },
                            blockquote({ children }) {
                              return <blockquote className="border-l-2 border-brand-accent pl-3 italic opacity-80 my-2">{children}</blockquote>;
                            },
                            table({ children }) {
                              return <div className="overflow-x-auto mb-3"><table className="min-w-full divide-y divide-brand-muted/20 border border-brand-muted/20 rounded">{children}</table></div>;
                            },
                            th({ children }) { return <th className="px-3 py-2 bg-black/10 text-left text-xs font-medium uppercase tracking-wider">{children}</th>; },
                            td({ children }) { return <td className="px-3 py-2 whitespace-nowrap border-t border-brand-muted/20">{children}</td>; }
                          }}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-brand-border text-brand-text max-w-[80%] p-3 rounded-2xl rounded-bl-sm flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    <span className="text-sm">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-brand-border bg-brand-bg">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-brand-bg border border-brand-border rounded-full pl-4 pr-12 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-accent transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 rounded-full text-brand-accent hover:bg-brand-accent/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
