import Image from "next/image";
import Board from "./components/Board";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-pink-300">
        <Board />
        <Footer />
      </div>
    </>
  );
}
