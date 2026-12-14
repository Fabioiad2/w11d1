import { useSelector } from "react-redux";
import RowCard from "../components/RowCard";

const Preferiti = () => {
  const favorites = useSelector((state) => state.favorites);

  return (
    <>
      <h2 className="my-4">Preferiti</h2>
      {favorites.length === 0 ? (
        <p>Nessun job preferito.</p>
      ) : (
        <RowCard jobs={favorites} />
      )}
    </>
  );
};

export default Preferiti;