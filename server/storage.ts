export interface IStorage {
  // Storage interface for future persistence needs
}

export class MemStorage implements IStorage {
  constructor() {
    // In-memory storage - simulation is stateless
  }
}

export const storage = new MemStorage();
