
import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! (Simulation)");
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl shadow-lg w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border p-4">
          <h2 className="text-xl font-semibold">Contact Me</h2>
          <button onClick={onClose} className="text-2xl font-light text-light-text-secondary dark:text-dark-text-secondary leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Your Email</label>
            <input type="email" id="email" required className="w-full bg-light-border dark:bg-dark-border border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent outline-none" />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium mb-1">Subject</label>
            <input type="text" id="subject" required className="w-full bg-light-border dark:bg-dark-border border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent outline-none" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
            <textarea id="message" rows={4} required className="w-full bg-light-border dark:bg-dark-border border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent outline-none"></textarea>
          </div>
          <button type="submit" className="w-full bg-light-accent dark:bg-dark-accent text-white font-bold py-2.5 px-4 rounded-lg hover:opacity-90 transition-opacity">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};