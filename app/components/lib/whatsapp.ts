export function createWhatsAppLink(phoneNumber: string, message: string) {
 const encodedMessage = encodeURIComponent(message);

 return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
