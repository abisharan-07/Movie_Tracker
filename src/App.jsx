import {
  useReducer,
  useRef,
  useContext,
  useMemo,
  useCallback,
} from "react";
import MovieItem from "./components/MovieItem";
import MovieStats from "./components/MovieStats";
import { ThemeContext } from "./context/ThemeContext";

const movieReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), title: action.payload, watched: false },
      ];
    case "TOGGLE":
      return state.map((m) =>
        m.id === action.payload ? { ...m, watched: !m.watched } : m
      );
    case "REMOVE":
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
};

export default function App() {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const inputRef = useRef();
  const { dark, toggleTheme } = useContext(ThemeContext);

  const addMovie = useCallback(() => {
    if (!inputRef.current.value.trim()) return;
    dispatch({ type: "ADD", payload: inputRef.current.value });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const stats = useMemo(() => {
    const watched = movies.filter((m) => m.watched).length;
    return { total: movies.length, watched };
  }, [movies]);

  return (
    <div className="min-h-screen flex justify-center items-center
      bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-[480px]">
        <h1 className="text-3xl font-bold text-center mb-4">
          Favorite Movies
        </h1>
        

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            placeholder="Add a movie..."
            className="flex-1 px-3 py-2 rounded-md border
            dark:bg-gray-700 dark:border-gray-600"
          />

          <button
            onClick={addMovie}
            className="px-4 py-2 rounded-md text-white
            bg-gradient-to-r from-blue-500 to-indigo-600
            hover:opacity-90 transition"
          >
            Add
          </button>
        </div>

        {/* Theme Button */}
        <button
          onClick={toggleTheme}
          className="w-full mb-4 py-2 rounded-md text-white
          bg-gradient-to-r from-green-500 to-emerald-600 "
        >
          Switch to {dark ? "Light" : "Dark"} Theme
        </button>

        {/* Movie List */}
        <div className="space-y-3">
          {movies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              dispatch={dispatch}
            />
          ))}
        </div>

        {/* Stats */}
        <MovieStats stats={stats} />
      </div>
     </div>
  );
}

