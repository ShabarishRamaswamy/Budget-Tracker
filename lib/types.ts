export type Entry = {
    amount: number;         // USD
    title?: string;
    category?: string;
    createdAt: number;      // epoch ms
  };
  
  export type DaySection = {
    key: string;            // "YYYY-MM-DD"
    total: number;
    data: Entry[];
  };
  