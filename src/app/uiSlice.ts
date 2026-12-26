import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProjectCategory } from '../types';

export type ThemeMode = 'dark' | 'light';

interface UiState {
  theme: ThemeMode;
  activePortfolioCategory: ProjectCategory;
  mobileMenuOpen: boolean;
  megaMenuOpen: boolean;
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('dsa-infotech-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

const initialState: UiState = {
  theme: getInitialTheme(),
  activePortfolioCategory: 'All',
  mobileMenuOpen: false,
  megaMenuOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setActivePortfolioCategory(state, action: PayloadAction<ProjectCategory>) {
      state.activePortfolioCategory = action.payload;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    setMegaMenuOpen(state, action: PayloadAction<boolean>) {
      state.megaMenuOpen = action.payload;
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  setActivePortfolioCategory,
  setMobileMenuOpen,
  setMegaMenuOpen,
} = uiSlice.actions;

export default uiSlice.reducer;
