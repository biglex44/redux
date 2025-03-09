import { createStore } from "redux";
import { taskReducer } from "./taskReducer";
import { composeWithDevTools } from "redux-devtools-extension";

const store = createStore(taskReducer, composeWithDevTools());

export default store;
