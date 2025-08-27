import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import SearchResultList from "./components/SearchResultList";
import { ToastContainer } from "react-toastify";

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div className="px-6 md:px-12">
      <ToastContainer theme="dark" />
      <SearchBar
        setError={setError}
        setLoading={setLoading}
        setResults={setResults}
      />
      <SearchResultList loading={loading} error={error} results={results} />
    </div>
  );
}

export default App;
