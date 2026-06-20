
export const WHATSAPP_CONFIG = {
  businessNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  
  businessName: 'MKP Digital',
  businessHours: {
    start: '09:00',
    end: '18:00',
    timezone: 'Asia/Kolkata',
    workingDays: [1, 2, 3, 4, 5, 6] 
  },
  
  autoResponses: {
    businessHours: 'Hi! Thanks for reaching out. We\'re available now and will respond shortly.',
    afterHours: 'Hello! We\'re currently offline. Please leave your message and we\'ll get back to you during business hours (9 AM - 6 PM IST, Mon-Sat).',
    weekends: 'Hi! We\'re closed on Sundays. Please leave your message and we\'ll respond on Monday.'
  },
  
  defaultMessages: {
    general: 'Hello! I\'m interested in your digital solutions. Can you help me?',
    webDevelopment: 'Hi! I need help with web development for my business.',
    graphicDesign: 'Hello! I\'m looking for graphic design services.',
    softwareDevelopment: 'Hi! I need custom software development.',
    socialMediaMarketing: 'Hello! I\'m interested in your social media marketing services.',
    quote: 'Hi! I\'d like to get a quote for my project.',
    support: 'Hello! I need support with my current project.',
    consultation: 'Hi! I\'d like to schedule a free consultation.',
    urgent: '🚨 URGENT: I need immediate assistance with my project.',
  }
};

export const serviceMessages = {
  'Video Production': 'Hi! I\'m interested in your video production services. Can you share more details?',
  'Graphic Design': 'Hello! I need professional graphic design for my business.',
  'Web Development': 'Hi! I\'m looking for web development services. Can we discuss my requirements?',
  'Software Development': 'Hello! I need custom software development. Can you help?',
  'E-commerce Development': 'Hi! I want to build an online store. Can you assist?',
  'Social Media Marketing': 'Hello! I\'m interested in your social media marketing services.',
  'Brand Strategy': 'Hi! I need help with brand strategy and positioning.',
  'UI/UX Design': 'Hello! I\'m looking for UI/UX design services.',
  'Custom ERP/CRM': 'Hi! I need a custom ERP/CRM solution for my business.',
  'Cloud & API Integration': 'Hello! I need help with cloud and API integration.',
  'Maintenance & Support': 'Hi! I need ongoing maintenance and support services.',
};

export const sendWhatsAppMessage = (message, phoneNumber = WHATSAPP_CONFIG.businessNumber) => {
  const cleanPhoneNumber = phoneNumber.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
};

export const sendServiceInquiry = (serviceName, customMessage = '') => {
  let message;
  
  if (customMessage) {
    message = customMessage;
  } else if (serviceMessages[serviceName]) {
    message = serviceMessages[serviceName];
  } else {
    message = `Hi! I'm interested in your "${serviceName}" service. Can you provide more information?`;
  }
  
  const greeting = getTimeBasedGreeting();
  const fullMessage = `${message}\n\n${greeting}`;
  
  sendWhatsAppMessage(fullMessage);
};

export const isBusinessHours = () => {
  const now = new Date();
  const day = now.getDay(); c.
  const time = now.toTimeString().slice(0, 5);
  
  const { start, end, workingDays } = WHATSAPP_CONFIG.businessHours;
  
  if (!workingDays.includes(day)) {
    return false;
  }
  
  return time >= start && time <= end;
};

export const getTimeBasedGreeting = () => {
  const now = new Date();
  const day = now.getDay();
  
  if (day === 0) {
    return WHATSAPP_CONFIG.autoResponses.weekends;
  }
  
  if (isBusinessHours()) {
    return WHATSAPP_CONFIG.autoResponses.businessHours;
  }
  
  return WHATSAPP_CONFIG.autoResponses.afterHours;
};

export const sendQuoteRequest = (serviceType = '', projectDetails = '') => {
  let message = 'Hi! I\'d like to request a quote for my project.\n\n';
  
  if (serviceType) {
    message += `Service needed: ${serviceType}\n`;
  }
  
  if (projectDetails) {
    message += `Project details: ${projectDetails}\n`;
  }
  
  message += '\nCan you please provide a detailed quote? Thank you!';
  
  sendWhatsAppMessage(message);
};

export const sendConsultationRequest = (preferredTime = '', projectType = '') => {
  let message = 'Hi! I\'d like to schedule a free consultation call.\n\n';
  
  if (projectType) {
    message += `Project type: ${projectType}\n`;
  }
  
  if (preferredTime) {
    message += `Preferred time: ${preferredTime}\n`;
  }
  
  message += '\nPlease let me know your available slots. Thank you!';
  
  sendWhatsAppMessage(message);
};

export const sendUrgentMessage = (message, priority = 'high') => {
  const priorityEmojis = {
    low: '📝',
    medium: '⚡',
    high: '🚨',
    critical: '🔥'
  };
  
  const urgentMessage = `${priorityEmojis[priority]} PRIORITY: ${priority.toUpperCase()}\n\n${message}\n\nThis is an urgent request. Please respond as soon as possible.`;
  sendWhatsAppMessage(urgentMessage);
};

export const sendTrackedMessage = (message, source = 'website', page = window.location.pathname) => {
  const trackedMessage = `${message}\n\n---\nSource: ${source}\nPage: ${page}\nTime: ${new Date().toLocaleString()}`;
  
  if (typeof gtag !== 'undefined') {
    gtag('event', 'whatsapp_click', {
      event_category: 'engagement',
      event_label: source,
      custom_parameter_page: page
    });
  }
  
  sendWhatsAppMessage(trackedMessage);
};

export const sendMessageWithAttachment = (message, attachmentInfo = '') => {
  let fullMessage = message;
  
  if (attachmentInfo) {
    fullMessage += `\n\n📎 Attachment Details:\n${attachmentInfo}`;
  }
  
  fullMessage += '\n\nNote: Please share any relevant files or documents after we connect on WhatsApp.';
  
  sendWhatsAppMessage(fullMessage);
};