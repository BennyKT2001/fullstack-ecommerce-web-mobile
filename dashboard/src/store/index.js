import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';


//! This is the store that will be used to store the state of the entire application.
const store = configureStore({
    reducer: rootReducer
});


export default store;