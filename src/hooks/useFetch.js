// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    if (!url) return;

    setChargement(true);
    setErreur(null);
    setData(null);

    const loadingDelay = setTimeout(() => {
      fetch(url)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Erreur HTTP! Statut: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          setData(data);
          setErreur(null);
        })
        .catch((err) => {
          setErreur(err);
          setData(null);
          console.error('? Erreur useFetch:', err);
        })
        .finally(() => {
          setChargement(false);
        });
    }, 1500);

    return () => {
      clearTimeout(loadingDelay);
    };
  }, [url]);

  return { data, chargement, erreur };
}

export default useFetch;
