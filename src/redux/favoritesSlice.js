import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const food = action.payload;
      const existingIndex = state.favoriterecipes.findIndex(
        (item) => item.idFood === food.idFood
      );
      if (existingIndex >= 0) {
        state.favoriterecipes.splice(existingIndex, 1); // Remove from favorites
      } else {
        state.favoriterecipes.push(food); // Add to favorites
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
