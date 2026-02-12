
import React from 'react';
import { Shield, Sun, Video, Maximize } from 'lucide-react';

export const CATEGORIES = [
  { id: 'Solar CCTV', name: 'Solar CCTV', icon: <Sun className="w-5 h-5" /> },
  { id: 'Dual Lens', name: 'Dual Lens', icon: <Video className="w-5 h-5" /> },
  { id: 'PTZ', name: 'PTZ Cameras', icon: <Maximize className="w-5 h-5" /> },
  { id: 'Outdoor', name: 'Outdoor Pro', icon: <Shield className="w-5 h-5" /> },
];

export const WHATSAPP_NUMBER = "8613692134701"; // Primary factory-direct contact

/**
 * Generates a WhatsApp link with a pre-filled message based on context.
 * Optimized for B2B Nigerian distributors and specific product inquiries.
 */
export const getWhatsAppLink = (product?: { name: string; moq?: string; price?: string }) => {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  
  let message = "";
  if (product) {
    // Product-specific B2B inquiry with structured details
    message = `Hello PANWEI, I'm a CCTV distributor from Nigeria. I'm interested in the following product for long-term cooperation:

Product: ${product.name}
MOQ: ${product.moq || 'N/A'}
Price Range: ${product.price || 'N/A'}

Please share bulk pricing and shipping options to Lagos.`;
  } else {
    // General B2B distributor message
    message = `Hello PANWEI, I'm a CCTV distributor from Nigeria. Please share MOQ, bulk price, and shipping options to Lagos. Looking for long-term cooperation.`;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};
