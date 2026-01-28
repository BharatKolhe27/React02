import { useEffect, useState } from "react";
import axios from "axios";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(url)
      .then((res) => {
        console.log("API RESPONSE:", res.data);
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("API ERROR:", err);
        setError("Something went wrong");
        // setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
