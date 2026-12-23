import React from "react";
import { GetLaunchesAPI } from "../../api/GetLaunches";

export const launchContextDefaults = {
  listLaunches: Function,
  items: [],
  sort: false,
  setSort: Boolean,
  filter: "",
  setFilter: Function,
  loading: false,
  setLoading: Function,
  hasError: false,
  setError: Function,
};

export const LaunchContext = React.createContext(launchContextDefaults);
export const useLaunchContext = () => React.useContext(LaunchContext);

export const LaunchProvider = ({ children }) => {
  const [items, setItems] = React.useState([]);
  const [sort, setSort] = React.useState(false);
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [hasError, setError] = React.useState(false);

  return (
    <LaunchContext.Provider
      value={{
        listLaunches: React.useCallback(async () => {
          setFilter("");
          setLoading(true);
          setSort(false);
          setError(false);
          try {
            setItems(await GetLaunchesAPI());
          } catch {
            setError(true);
          } finally {
            setLoading(false);
          }
        }, []),
        items,
        sort,
        setSort,
        filter,
        setFilter,
        hasError,
        setLoading,
        loading,
      }}
    >
      {children}
    </LaunchContext.Provider>
  );
};
