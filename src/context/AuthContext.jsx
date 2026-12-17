import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext(null);

const initialState = {
  user: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case "LOGGED_IN":
      return { user: action.payload };
    case "LOGGED_OUT":
      return { user: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  function signIn(user) {
    dispatch({ type: "LOGGED_IN", payload: user });
  }

  function signOut() {
    dispatch({ type: "LOGGED_OUT" });
  }

  return (
    <AuthContext.Provider value={{ user: state.user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}