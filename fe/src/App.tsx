import { useEffect } from "react";
import useToken from "./hooks/useToken";
import Home from "./pages/Home";
import { ToastContainer, toast, Slide } from "react-toastify";
import { Routes, Route } from "react-router-dom";
import Project from "./pages/Project";
import ScrollReveal from "scrollreveal";

function App() {
  const { isLoading, error } = useToken();

  useEffect(() => {
    const sr = ScrollReveal({
      useDelay: "onload",
      duration: 500,
      distance: "100px",
    });

    sr.reveal(".reveal-left", {
      origin: "left",
    });
    sr.reveal(".reveal-right", {
      origin: "right",
    });
    sr.reveal(".reveal-scale-bottom", {
      origin: "bottom",
      reset: true,
      scale: 0.75,
    });
  }, []);

  useEffect(() => {
    if (isLoading) console.log("Masih loading belum bisa kirim email...");
    else if (!isLoading && !error)
      console.log("Gass sudah bisa kirim email...");

    if (error) {
      toast.error(error + ", cannot send message", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Slide,
        style: {
          maxWidth: "250px",
          top: "124px",
          background: "#48435c",
          color: "#61e786",
          borderRadius: "8px",
          marginRight: "8px",
        },
      });
    }
  }, [isLoading, error]);

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/project/:projectID"} element={<Project />} />
      </Routes>
    </>
  );
}

export default App;
