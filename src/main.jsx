import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// import ReactDOM from 'react-dom/client';
import { createStore } from 'redux';
import { noteReducer } from './reducers/noteReducer';

// const noteReducer = (state = [], action) => {
//   switch (action.type) {
//     case 'NEW_NOTE':
// Wrong Way: No pure function.
// state.push(action.payload);
// Rigth Way: Pure function (always returns the same result with the same params);
//       return state.concat(action.payload);

//     case 'TOGGLE_IMPORTANCE':
//       return state.map((note) =>
//         note.id !== action.payload.id
//           ? note
//           : { ...note, important: !note.important }
//       );

//     default:
//       return state;
//   }
// };

const store = createStore(noteReducer);

store.dispatch({
  type: 'NEW_NOTE',
  payload: {
    content: 'the app state is in redux store',
    important: true,
    id: 1,
  },
});

store.dispatch({
  type: 'NEW_NOTE',
  payload: {
    content: 'state changes are made with actions',
    important: false,
    id: 2,
  },
});

store.dispatch({
  type: 'TOGGLE_IMPORTANCE',
  payload: {
    id: 2,
  },
});

const root = createRoot(document.getElementById('root'));

const renderApp = () => {
  root.render(
    <StrictMode>
      <App states={store.getState()} />
    </StrictMode>
  );
};

store.subscribe(renderApp);
renderApp();
