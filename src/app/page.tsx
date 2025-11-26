"use client";

import { useEffect, useState } from "react";
import { Graph } from "./Graph";
import dayjs from "dayjs";
import { Stock, StockApiResponse, StockNamesResponse } from "./types";
import axios from "axios";
import { Autocomplete, TextField } from "@mui/material";

const LIMIT = 100;

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<string[]>([]);
  const [symbols, setSymbols] = useState(["SPY"]);
  const [startTime, setStartTime] = useState(
    dayjs(new Date()).subtract(3, "months").format("YYYY-MM-DD HH:mm:ss")
  );
  const [endTime, setEndTime] = useState(
    dayjs(new Date()).format("YYYY-MM-DD HH:mm:ss")
  );
  const [interval, setInverval] = useState("1week");
  const [data, setData] = useState({});

  useEffect(() => {
    if (inputValue) {
      axios
        .get<StockNamesResponse>(
          "https://api.massive.com/v3/reference/tickers",
          {
            params: {
              search: inputValue,
              limit: LIMIT,
              market: "stocks",
              order: "asc",
              sort: "ticker",
              apiKey: process.env.NEXT_PUBLIC_SECOND_API_KEY,
            },
          }
        )
        .then(({ data }) => {
          setOptions(data.results.map(({ ticker }) => ticker));
        });
    }
  }, [inputValue]);

  useEffect(() => {
    axios
      .get<StockApiResponse>("https://api.twelvedata.com/time_series", {
        params: {
          symbol: symbols.join(","),
          start_date: startTime,
          end_date: endTime,
          timezone: "Asia/Jerusalem",
          apikey: process.env.NEXT_PUBLIC_API_KEY,
          interval: interval,
        },
      })
      .then(({ data }) => {
        console.log(data);
        setData(data);
      });
  }, [endTime, interval, startTime, symbols]);

  return (
    <div>
      <Autocomplete
        multiple
        options={options}
        getOptionLabel={(option) => option}
        value={symbols}
        onChange={(_, newValue) => {
          setSymbols(newValue);
        }}
        onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select stocks"
            placeholder="Search..."
            InputProps={{
              ...params.InputProps,
              endAdornment: <>{params.InputProps.endAdornment}</>,
            }}
          />
        )}
        filterSelectedOptions
      />

      <Graph symbols={symbols} data={data} />
    </div>
  );
}
