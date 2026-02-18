// Database Service - Simulates secure data storage
export class DatabaseService {
  constructor() {
    // Simulated secure database
    this.tickets = [];
    this.encryptionKey = "AES-256-SECURE";
  }

  // Simulate encryption
  encrypt(data) {
    return {
      encrypted: true,
      data: btoa(JSON.stringify(data)),
      timestamp: new Date().toISOString(),
      algorithm: "AES-256-GCM",
    };
  }

  // Decrypt function
  decrypt(encryptedData) {
    try {
      return JSON.parse(atob(encryptedData.data));
    } catch (error) {
      console.error("Decryption error:", error);
      return null;
    }
  }

  // Store ticket securely
  storeTicket(ticketData) {
    const ticket = {
      id: `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...ticketData,
      createdAt: new Date().toISOString(),
      status: "assigned",
      encrypted: this.encrypt(ticketData),
    };

    this.tickets.push(ticket);
    return ticket;
  }

  // Retrieve ticket
  getTicket(id) {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      return {
        ...ticket,
        decryptedData: this.decrypt(ticket.encrypted),
      };
    }
    return null;
  }

  // Get all tickets
  getAllTickets() {
    return this.tickets.map(t => ({
      ...t,
      decryptedData: this.decrypt(t.encrypted),
    }));
  }

  // Update ticket status
  updateTicketStatus(id, status) {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      ticket.status = status;
      ticket.updatedAt = new Date().toISOString();
      return ticket;
    }
    return null;
  }

  // Add message to ticket
  addMessage(ticketId, message) {
    const ticket = this.tickets.find(t => t.id === ticketId);
    if (ticket) {
      if (!ticket.messages) ticket.messages = [];
      ticket.messages.push({
        ...message,
        timestamp: new Date().toISOString(),
        encrypted: this.encrypt(message),
      });
      return ticket;
    }
    return null;
  }
}

export default DatabaseService;
