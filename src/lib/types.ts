export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  category: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Budget {
  category: string;
  amount: number;
}
