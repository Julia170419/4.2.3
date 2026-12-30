import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface CardState {
    filters: {
        search: string,
        skills: string[]
    },
    currentPage: number,
    city: string
}

const initialState: CardState = {
    filters: {
        search: '',
        skills: ['JavaScript', 'React', 'Redux', 'Python']
    },
    currentPage: 1,
    city: 'moscow'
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
        toggleCity (state, action) {
            state.city = action.payload
        }
    },
})

export const {addSkill, setSkills, removeSkill, setSearchFilter, togglePage, toggleCity} = cardSlice.actions;

export default cardSlice.reducer;