import React, { useState } from "react";
import EcommerceForms from "./Pages/EcommerceForms";
import HMSForms from "./Pages/HMSForms";
import "./App.css";

function App() {
  const [activeView, setActiveView] = useState("welcome"); // 'welcome' | 'hms' | 'ecommerce'

  return (
    <div className="min-h-screen bg-slate-100">
      {/* top bar */}
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
            UI
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-900">
              UI Design & Forms Interface
            </h1>
            <p className="text-xs text-slate-500">
              React + Vite + TailwindCSS · Schema-driven
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveView("welcome")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              activeView === "welcome"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveView("hms")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              activeView === "hms"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            HMS UI
          </button>
          <button
            onClick={() => setActiveView("ecommerce")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              activeView === "ecommerce"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            E-Commerce UI
          </button>
        </div>
      </header>

      {/* main content */}
      <main className="p-6">
        {activeView === "welcome" && <WelcomeScreen onSelect={setActiveView} />}
        {activeView === "hms" && <HMSForms />}
        {activeView === "ecommerce" && <EcommerceForms />}
      </main>
    </div>
  );
}

function WelcomeScreen({ onSelect }) {
  return (
    <div className="mx-auto max-w-4xl rounded-2xl bg-white p-10 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Welcome to UI Design & Forms Interface
      </h2>
      <p className="mt-2 text-slate-500">
        Choose which schema-based UI set you want to view. You can switch
        between <span className="font-semibold">Hospital Management System</span>{" "}
        forms and <span className="font-semibold">E-commerce</span> forms
        anytime.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            HMS Forms & UI
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Patient, Doctor, Appointment, Bill, Prescription, Hospital, Admission.
          </p>
          <button
            onClick={() => onSelect("hms")}
            className="mt-4 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Open HMS UI
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-sm font-semibold text-slate-900">
            E-commerce Forms
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            User, Product, Category, Order, Cart, Wishlist, Address, Review.
          </p>
          <button
            onClick={() => onSelect("ecommerce")}
            className="mt-4 w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100"
          >
            Open E-commerce UI
          </button>
        </div>
      </div>

      <div className="mt-8 rounded-lg bg-slate-900/90 p-4 text-sm text-slate-100">
        <p className="font-medium">Tip</p>
        <p className="text-slate-100/80">
          This is just UI — no backend. Hook your APIs later or wrap forms in
          React Hook Form / Formik.
        </p>
      </div>
    </div>
  );
}

export default App;