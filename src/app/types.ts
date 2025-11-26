export type StockApiResponse =
  | {
      [symbol: string]: StockData;
    }
  | StockData;

export type StockData = {
  meta: StockMeta;
  values: StockCandle[];
  status: string;
};

export type  StockMeta = {
  symbol: string;
  interval: string;
  currency: string;
  exchange_timezone: string;
  exchange: string;
  mic_code: string;
  type: string;
}

export type StockCandle = {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
}

export type Stock = {
    ticker: string,
      name: string,
      market: string,
      locale: string,
      primary_exchange: string,
      type: string,
      active: boolean,
      currency_name:string
      cik: string
      composite_figi: string
      share_class_figi: string
      last_updated_utc: string
}

export type StockNamesResponse = {
    results: Stock[]
}