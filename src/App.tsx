import { Route, Routes } from "react-router-dom";

import "./App.css"
import Navbar from "./Components/Navbar"; import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import { MovieProvider } from "./contexts/MovieContext";
 function App() {
return (
<MovieProvider> <Navbar />
<main className="flex felx-col p-2x1 w-full box-border">
<Routes>
<Route path="/" element={<Home />}></Route>
<Route path="/favorites" element={<Favorites />}></Route>
</Routes>
</main>
</MovieProvider>)
}
export default App
