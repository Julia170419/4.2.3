import type { ItemCardProps } from "../types";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { fetchCards } from './CardsThunks'

interface CardState {
    cardList: ItemCardProps[],
    card: ItemCardProps | null,
    filters: {
        search: string,
        city: string,
        skills: string[]
    },
    currentPage: number,
    totalPages: number,
    isLoading: boolean,
    error: string | null,
}

const initialState: CardState = {
    cardList: [],
    card: null,
    filters: {
        search: '',
        city: 'Все города',
        skills: ['JavaScript', 'React', 'Redux', 'Python']
    },
    currentPage: 1,
    totalPages: 1,
    isLoading: false,
    error: null,
}

export const cardSlice = createSlice({
    name: 'cardList',
    initialState,
    reducers: {
        addSkill (state, action) {
            const skill = action.payload.trim();
            if (!skill) return;
            if (!state.filters.skills.includes(skill)) {
                state.filters.skills.push(skill);
            }
            state.currentPage = 1;
        },
        setSkills(state, action: PayloadAction<string[]>) {
            state.filters.skills = action.payload;
            state.currentPage = 1;
        },
        removeSkill (state, action) {
            state.filters.skills = state.filters.skills.filter(item => item !== action.payload);
            state.currentPage = 1;
        },
        togglePage (state, action) {
            state.currentPage = action.payload;
        },
        setSearchFilter (state, action) {
            state.filters.search = action.payload;
            state.currentPage = 1;
        },
        toggleCityFilter (state, action) {
            state.filters.city = action.payload;
            state.currentPage = 1;
        },
        openCard (state, action) {
            state.card = action.payload;
        }
   },
   extraReducers: builder => { 
    builder
        .addCase(fetchCards.pending, (state) => {
            state.isLoading = true,
            state.error = null
        })
        .addCase(fetchCards.fulfilled, (state, action) => {
            state.isLoading = false,
            state.error = null,
            state.cardList = action.payload.jobs,
            state.totalPages = action.payload.totalPages
        })
        .addCase(fetchCards.rejected, (state, action) => {
            state.isLoading = false,
            state.error = action.payload as string
        })
    }
})

export const {addSkill, setSkills, removeSkill, setSearchFilter, toggleCityFilter, togglePage, openCard} = cardSlice.actions;

export default cardSlice.reducer;