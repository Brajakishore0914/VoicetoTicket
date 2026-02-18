// Developer Assignment Service
export class DeveloperAssignmentService {
  constructor() {
    this.developers = [
      {
        id: "DEV-001",
        name: "Hanako Yamamoto",
        title: "Backend Lead",
        expertise: ["Backend", "Server", "Database", "Infrastructure"],
        avatar: "H",
        language: "Japanese",
        status: "online",
        responseTime: "2-5 min",
      },
      {
        id: "DEV-002",
        name: "Rahul Singh",
        title: "Frontend Engineer",
        expertise: ["Frontend", "UI", "UX", "Client"],
        avatar: "R",
        language: "Odia",
        status: "online",
        responseTime: "3-7 min",
      },
      {
        id: "DEV-003",
        name: "Amit Patel",
        title: "Database Admin",
        expertise: ["Database", "Data Loss", "Recovery", "Backup"],
        avatar: "A",
        language: "Hindi",
        status: "online",
        responseTime: "1-3 min",
      },
      {
        id: "DEV-004",
        name: "Chen Wei",
        title: "DevOps Engineer",
        expertise: ["Infrastructure", "Deployment", "Server", "Cloud"],
        avatar: "C",
        language: "Chinese",
        status: "online",
        responseTime: "2-4 min",
      },
    ];
  }

  // Intelligent developer assignment based on domain
  assignDeveloper(category, language = "English") {
    const categoryMapping = {
      "Backend": ["DEV-001", "DEV-004"],
      "Frontend": ["DEV-002"],
      "Database": ["DEV-003"],
      "Infrastructure": ["DEV-004"],
      "Server": ["DEV-001", "DEV-004"],
      "Client": ["DEV-002"],
      "API": ["DEV-001"],
      "Security": ["DEV-001", "DEV-003"],
    };

    let assignableDevs = categoryMapping[category] || ["DEV-001", "DEV-002"];
    
    // Find best match considering language and availability
    let assignedDev = null;
    
    for (let devId of assignableDevs) {
      const dev = this.developers.find(d => d.id === devId);
      if (dev && dev.status === "online") {
        assignedDev = dev;
        break;
      }
    }

    // Fallback to first available online dev
    if (!assignedDev) {
      const onlineDev = this.developers.find(d => d.status === "online");
      assignedDev = onlineDev || this.developers[0];
    }

    return assignedDev;
  }

  // Get developer by ID
  getDeveloper(id) {
    return this.developers.find(d => d.id === id);
  }

  // Get all developers
  getAllDevelopers() {
    return this.developers;
  }

  // Update developer status
  updateDevStatus(id, status) {
    const dev = this.developers.find(d => d.id === id);
    if (dev) {
      dev.status = status;
      return dev;
    }
    return null;
  }
}

export default DeveloperAssignmentService;
