import { configureStore } from '@reduxjs/toolkit';
import userReducer from './user/slice';
import timerReducer from './timer/slice';
import statisticsReducer from './statistics/slice';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';

const persistConfig = {
    key: 'main',
    storage,
};

const reducers = combineReducers({
    user: userReducer,
    timer: timerReducer,
    statistics: statisticsReducer
});
const persistedReducer = persistReducer(persistConfig, reducers);

export default configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});
