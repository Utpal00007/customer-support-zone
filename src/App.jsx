import { Suspense } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer";
import IssuesManagement from "./components/IssuesManagement/IssuesManagement";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "./components/Loader/Loader";

const fetchIssues = async () => {
  const res = await fetch("/data.json");

  if (!res.ok) {
    throw new Error("Failed to fetch issues");
  }

  return res.json();
};

function App() {
  const fetchPromise = fetchIssues();
  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback={<Loader></Loader>}>
        {" "}
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>

      <Footer></Footer>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      ></ToastContainer>
    </>
  );
}

export default App;
