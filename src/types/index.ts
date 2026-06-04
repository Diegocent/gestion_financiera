import type {
  Account,
  Category,
  Promotion,
  Transaction,
  TransactionItem,
  TransactionType,
  CategoryType,
  AccountType,
} from "@prisma/client";

export type TransactionWithRelations = Transaction & {
  category: Category;
  account: Account | null;
  items: TransactionItem[];
};

export type PromotionWithCategory = Promotion & { category: Category };

export type { TransactionType, CategoryType, AccountType };

export interface TransactionItemInput {
  name: string;
  amount: number;
}
