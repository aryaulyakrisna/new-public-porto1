import { useRef, useState } from "react";
import Button from "./Button";
import apiClient from "../services/apiClient";
import { getAccessToken } from "../utils/token";
import { ToastContainer, toast, Slide } from "react-toastify";

const ContactMe = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    const body = (bodyRef.current as HTMLDivElement).innerHTML;

    if (!name) {
      toast.error("Name must be filled", {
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
          top: "100px",
          background: "#48435c",
          color: "#61e786",
          borderRadius: "8px",
          marginRight: "8px",
          gap: "8px",
        },
      });

      return;
    }

    if (!email) {
      toast.error("Email must be filled", {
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
          top: "100px",
          background: "#48435c",
          color: "#61e786",
          borderRadius: "8px",
          marginRight: "8px",
          gap: "8px",
        },
      });

      return;
    }

    if (!body) {
      toast.error("Message must be filled", {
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
          top: "100px",
          background: "#48435c",
          color: "#61e786",
          borderRadius: "8px",
          marginRight: "8px",
          gap: "8px",
        },
      });

      return;
    }

    setIsLoading(true);

    const headers = {
      Authorization: `Bearer ${getAccessToken()}`,
    };

    try {
      await apiClient.post(
        "/email",
        {
          name,
          email,
          body,
        },
        { headers }
      );

      toast.error("Message is sent", {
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
          top: "100px",
          background: "#48435c",
          color: "#61e786",
          borderRadius: "8px",
          marginRight: "8px",
          gap: "8px",
        },
      });
    } catch (err) {
      toast.error((err as Error).message + ", failed to send a message", {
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
          gap: "8px",
        },
      });
    } finally {
      setIsLoading(false);
      setName("");
      setEmail("");
      (bodyRef.current as HTMLDivElement).innerHTML = "Your message...";
    }
  };

  return (
    <>
      <ToastContainer />

      <div
        className="w-full max-w-5xl min-h-fit flex flex-col gap-4  justify-center p-8 pb-16 text-[var(--base)]"
        id="contact-me"
      >
        <label className="flex flex-col gap-4" htmlFor="name">
          <span className="font-bbh text-2xl text-shadow-lg/40 max-sm:text-lg">
            Name
          </span>
          <input
            className="text-[var(--base)] placeholder:text-[var(--base)] text-shadow-lg/40"
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            placeholder="Your name..."
          />
        </label>

        <label className="flex flex-col gap-4" htmlFor="email">
          <span className="font-bbh text-2xl text-shadow-lg/40 max-sm:text-lg">
            Email
          </span>
          <input
            className="text-[var(--base)] placeholder:text-[var(--base)] text-shadow-lg/40"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            placeholder="Your email..."
          />
        </label>

        <label className="flex flex-col gap-4" htmlFor="message">
          <span className="font-bbh text-2xl text-shadow-lg/40 max-sm:text-lg">
            Message
          </span>
          <div
            id="message"
            contentEditable
            className="text-shadow-lg/40"
            ref={bodyRef}
          >
            Your message...
          </div>
        </label>

        <div className="flex justify-end mt-8">
          <Button
            children={
              isLoading ? (
                <span className="loading loading-dots loading-md"></span>
              ) : (
                <span className="text-lg font-semibold">Send</span>
              )
            }
            onClick={handleSubmit}
          />
        </div>
      </div>
    </>
  );
};

export default ContactMe;
