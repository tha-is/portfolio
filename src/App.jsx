import Header from "./components/Header";
import Footer from "./components/Footer";
import Cards from "./components/Cards";
import Filter from "./components/FIlter";

function App() {
  return (
    <>
      <div className="container-fluid d-flex flex-column min-vh-100">
        <Header />
        <div className="p-0 flex-fill">
          <Cards />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
