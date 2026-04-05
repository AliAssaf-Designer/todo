import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { localStorageMiddleware } from "./middleware/localStorageMiddleware";

const middleware = (getDefaultMiddleware) => {
  const middlewares = getDefaultMiddleware();

  if (import.meta.env.DEV) {
    import("redux-logger").then(({ default: logger }) => {
      middlewares.push(logger);
    });
  }

  middlewares.push(localStorageMiddleware);
  return middlewares;
};

export const store = configureStore({
  reducer: rootReducer,
  middleware,
});
