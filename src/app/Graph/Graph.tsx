"use client";

import { FC } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StockApiResponse, StockCandle, StockData } from "../types";
import dayjs from "dayjs";

const COLORS = ["red", "purple", "blue", "green", "orange"];

type Props = { data: StockApiResponse; symbols: string[] };

export const Graph: FC<Props> = ({ data, symbols }) => {
  const displayData: { symbol: string; datetime: string; close: string }[] = [];

  if (!data.values) {
    for (const symbol in data) {
      const stock = (
        data as {
          [symbol: string]: StockData;
        }
      )[symbol];

      stock.values?.forEach(({ datetime, close }) =>
        displayData.push({ datetime, symbol, close })
      );
      displayData.sort(
        (a, b) =>
          dayjs(a.datetime).toDate().getTime() -
          dayjs(b.datetime).toDate().getTime()
      );

      console.log(displayData);
    }
  } else {
    (data.values as StockCandle[]).forEach(({ close, datetime }) =>
      displayData.push({ datetime, close, symbol: symbols[0] })
    );
  }

  return (
    <div>
      <LineChart
        style={{ width: "100%", aspectRatio: 1.5, maxWidth: 1500 }}
        responsive
        margin={{
          top: 60,
          right: 200,
          bottom: 100,
          left: 200,
        }}
      >
        <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />

        {symbols.map((symbol, i) => (
          <Line
            type="monotone"
            dataKey="close"
            name={symbol}
            data={displayData.filter(
              ({ symbol: dataSymbol }) => dataSymbol === symbol
            )}
            key={symbol}
            stroke={COLORS[i]}
          ></Line>
        ))}

        <XAxis dataKey="datetime" height={20} />
        <YAxis
          width="auto"
          label={{ value: "CLOSE", position: "insideLeft", angle: -90 }}
          domain={["dataMin - 10", "dataMax + 10"]}
        />
        <Legend align="right" />
        <Tooltip />
      </LineChart>
    </div>
  );
};
