import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  password?: string;
  portfolio: PortfolioItem[];
}

export interface CoinDetail {
  id: string;
  name: string;
  symbol: string;
  image: { large: string };
  market_data: {
    current_price: { usd: number };
    price_change_percentage_24h: number;
    high_24h: { usd: number };
    low_24h: { usd: number };
    market_cap: { usd: number };
    total_volume: { usd: number };
    circulating_supply: number;
  };
  description: { en: string };
}

export interface PortfolioItem {
  id: string;
  name: string;
  symbol: string;
  image: string;
  amount: number;
  buyPrice: number;
}

export interface GlobalState {
  user: User | null;
  isLogin: boolean;
  isLoading: boolean;
  coins: Coin[];
  selectedCoin: CoinDetail | null;
  marketError: string | null;
  portfolio: PortfolioItem[];
  authError: string | null;
}

const getUsersFromStorage = (): User[] => {
  try {
    const saved = localStorage.getItem("crypto_users_db");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveUsersToStorage = (users: User[]) => {
  try {
    localStorage.setItem("crypto_users_db", JSON.stringify(users));
  } catch (error) {
    console.error("Failed to save users database", error);
  }
};

const getActiveSessionFromStorage = (): { user: User | null; isLogin: boolean } => {
  try {
    const activeUserId = localStorage.getItem("crypto_active_user_id");
    if (!activeUserId) return { user: null, isLogin: false };

    const users = getUsersFromStorage();
    const activeUser = users.find((u) => u.id === activeUserId);
    if (activeUser) {
      return { user: activeUser, isLogin: true };
    }
    return { user: null, isLogin: false };
  } catch {
    return { user: null, isLogin: false };
  }
};

const activeSession = getActiveSessionFromStorage();

const initialState: GlobalState = {
  user: activeSession.user,
  isLogin: activeSession.isLogin,
  isLoading: false,
  coins: [],
  selectedCoin: null,
  marketError: null,
  portfolio: activeSession.user ? activeSession.user.portfolio : [],
  authError: null,
};

interface FetchCoinDetailArgs {
  coinId: string;
}

export const fetchMarketData = createAsyncThunk(
  "globalStates/fetchMarketData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1"
      );
      if (!response.ok) throw new Error("Failed to fetch market data");
      const data = await response.json();
      return data as Coin[];
    } catch (error: any) {
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);

export const fetchCoinDetail = createAsyncThunk<
  CoinDetail,
  FetchCoinDetailArgs,
  { rejectValue: string }
>("globalStates/fetchCoinDetail", async ({ coinId }, { rejectWithValue }) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch coin details");
    }
    const data = await response.json();
    return data as CoinDetail;
  } catch (error: any) {
    return rejectWithValue(error.message || "Failed to load coin details");
  }
});

export const stateSlice = createSlice({
  name: "globalStates",
  initialState,
  reducers: {
    signup: (
      state,
      action: PayloadAction<{ email: string; password: string; name: string }>
    ) => {
      const users = getUsersFromStorage();
      const existingUser = users.find(
        (u) => u.email.toLowerCase() === action.payload.email.toLowerCase()
      );

      if (existingUser) {
        state.authError = "Account with this email already exists!";
        return;
      }

      const newUser: User = {
        id: "usr_" + Date.now(),
        email: action.payload.email,
        password: action.payload.password,
        name: action.payload.name,
        portfolio: [],
      };

      users.push(newUser);
      saveUsersToStorage(users);

      // Auto-login after signup
      localStorage.setItem("crypto_active_user_id", newUser.id);
      state.user = newUser;
      state.portfolio = [];
      state.isLogin = true;
      state.authError = null;
    },

    login: (
      state,
      action: PayloadAction<{ email: string; password: string }>
    ) => {
      const users = getUsersFromStorage();
      const matchedUser = users.find(
        (u) =>
          u.email.toLowerCase() === action.payload.email.toLowerCase() &&
          u.password === action.payload.password
      );

      if (!matchedUser) {
        state.authError = "Invalid email or password";
        return;
      }

      localStorage.setItem("crypto_active_user_id", matchedUser.id);
      state.user = matchedUser;
      state.portfolio = matchedUser.portfolio || [];
      state.isLogin = true;
      state.authError = null;
    },

    logout: (state) => {
      localStorage.removeItem("crypto_active_user_id");
      state.user = null;
      state.isLogin = false;
      state.portfolio = [];
      state.authError = null;
    },

    clearAuthError: (state) => {
      state.authError = null;
    },

    addToPortfolio: (state, action: PayloadAction<PortfolioItem>) => {
      if (!state.isLogin || !state.user) {
        state.authError = "Please log in to add items to your portfolio!";
        return;
      }

      const existingIndex = state.portfolio.findIndex(
        (item) => item.id === action.payload.id
      );

      if (existingIndex >= 0) {
        const existing = state.portfolio[existingIndex];
        const newTotalAmount = existing.amount + action.payload.amount;
        const newTotalCost =
          existing.amount * existing.buyPrice +
          action.payload.amount * action.payload.buyPrice;

        state.portfolio[existingIndex] = {
          ...existing,
          amount: newTotalAmount,
          buyPrice: newTotalCost / newTotalAmount,
        };
      } else {
        state.portfolio.push(action.payload);
      }

      // Sync active user's portfolio back to storage
      const users = getUsersFromStorage();
      const userIndex = users.findIndex((u) => u.id === state.user?.id);
      if (userIndex >= 0) {
        users[userIndex].portfolio = state.portfolio;
        saveUsersToStorage(users);
      }
    },

    removeFromPortfolio: (state, action: PayloadAction<string>) => {
      if (!state.isLogin || !state.user) return;

      state.portfolio = state.portfolio.filter(
        (item) => item.id !== action.payload
      );

      // Sync active user's portfolio back to storage
      const users = getUsersFromStorage();
      const userIndex = users.findIndex((u) => u.id === state.user?.id);
      if (userIndex >= 0) {
        users[userIndex].portfolio = state.portfolio;
        saveUsersToStorage(users);
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketData.pending, (state) => {
        state.isLoading = true;
        state.marketError = null;
      })
      .addCase(
        fetchMarketData.fulfilled,
        (state, action: PayloadAction<Coin[]>) => {
          state.isLoading = false;
          state.coins = action.payload;
        }
      )
      .addCase(fetchMarketData.rejected, (state, action) => {
        state.isLoading = false;
        state.marketError = action.payload as string;
      })

      .addCase(fetchCoinDetail.pending, (state) => {
        state.isLoading = true;
        state.marketError = null;
      })
      .addCase(
        fetchCoinDetail.fulfilled,
        (state, action: PayloadAction<CoinDetail>) => {
          state.isLoading = false;
          state.selectedCoin = action.payload;
        }
      )
      .addCase(fetchCoinDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.marketError = action.payload as string;
      });
  },
});

export const {
  signup,
  login,
  logout,
  clearAuthError,
  addToPortfolio,
  removeFromPortfolio,
} = stateSlice.actions;

export default stateSlice.reducer;