import { useEffect, useState } from "react";
import axios from "axios";

const useFetchPhotos=()=>{

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    axios
      .get("https://picsum.photos/v2/list?limit=30")
      .then((res) => {
        setPhotos(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch photos");
        setLoading(false);
      });

  }, []);

  return { photos, loading, error };
}


export default useFetchPhotos