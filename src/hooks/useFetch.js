import { useEffect, useReducer } from "react";

const initialState = {
  loading: true,
  error: null,
  data: null,
};

function fetchReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { loading: true, error: null, data: null };
    case "FETCH_SUCCESS":
      return { loading: false, error: null, data: action.payload };
    case "FETCH_ERROR":
      return { loading: false, error: action.payload, data: null };
    default:
      return state;
  }
}

export function useFetch(fetchFn, deps = []) {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      dispatch({ type: "FETCH_START" });
      try {
        const result = await fetchFn(controller.signal);
        if (!controller.signal.aborted) {
          dispatch({ type: "FETCH_SUCCESS", payload: result });
        }
      } catch (err) {
        if (!controller.signal.aborted && err.name !== "AbortError") {
          dispatch({
            type: "FETCH_ERROR",
            payload: err.message || "Something went wrong.",
          });
        }
      }
    }

    run();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}