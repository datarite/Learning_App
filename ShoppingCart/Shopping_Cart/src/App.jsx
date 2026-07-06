import Login from "./components/Login";
import AdminProvider from "./context/AdminContext";
import { BrowserRouter } from "react-router-dom";
import Navigator from "./Navigation";

function App() {
  return(
    <>
    <BrowserRouter>
      <AdminProvider>
          <Navigator/>
      </AdminProvider>
    </BrowserRouter>
    
    </>
  )
}
export default App;