"use client";

import React, { createContext, useContext, useState } from "react";

import { FirebaseProvider } from "./FirebaseContext";

const GlobalContext = createContext({
  state: null,
  setState: () => null,
  USER: {
    userType: "",
    desig: "",
    disabled: "",
    email: "",
    empid: "",
    id: "",
    password: "",
    phone: "",
    photoName: "",
    customerID: "",
    name: "",
    url: "",
    username: "",
  },
  setUSER: () => {},
  stateArray: [],
  setStateArray: () => [],
  stateObject: {},
  setStateObject: () => {},
});

export const GlobalContextProvider = ({ children }) => {
  const [state, setState] = useState("");
  const [USER, setUSER] = useState({
    userType: "",
    desig: "",
    disabled: "",
    email: "",
    empid: "",
    id: "",
    password: "",
    phone: "",
    photoName: "",
    customerID: "",
    name: "",
    url: "",
    username: "",
  });
  const [stateArray, setStateArray] = useState([]);
  const [stateObject, setStateObject] = useState({});

  return (
    <GlobalContext.Provider
      value={{
        state,
        setState,
        USER,
        setUSER,
        stateArray,
        setStateArray,
        stateObject,
        setStateObject,
      }}
    >
      <FirebaseProvider>{children}</FirebaseProvider>
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
