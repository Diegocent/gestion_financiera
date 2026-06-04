import { getAllTransactions } from "@/actions/transactions";
import { getAccounts } from "@/actions/accounts";
import { getCategories } from "@/actions/categories";
import { getPromotions } from "@/actions/promotions";

const empty = {
  transactions: [] as Awaited<ReturnType<typeof getAllTransactions>>,
  accounts: [] as Awaited<ReturnType<typeof getAccounts>>,
  categories: [] as Awaited<ReturnType<typeof getCategories>>,
  promotions: [] as Awaited<ReturnType<typeof getPromotions>>,
};

export async function loadAppData() {
  try {
    const [transactions, accounts, categories, promotions] = await Promise.all([
      getAllTransactions(),
      getAccounts(),
      getCategories(),
      getPromotions(),
    ]);
    return { transactions, accounts, categories, promotions };
  } catch {
    return empty;
  }
}
