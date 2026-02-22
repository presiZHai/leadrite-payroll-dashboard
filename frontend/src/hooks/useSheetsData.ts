import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const API = import.meta.env.VITE_API_URL;

export interface SheetData {
  [key: string]: any;
}

export interface LoanData {
  id: string;
  [key: string]: any;
}

export function useSheet(branch: string) {
  return useQuery({
    queryKey: ["sheet", branch],
    queryFn: async () => {
      const res = await axios.get<{ data: SheetData[] }>(`${API}/sheets/${branch}`);
      return res.data.data;
    }
  });
}

export function useLoans() {
  return useQuery({
    queryKey: ["loans"],
    queryFn: async () => {
      const res = await axios.get<{ data: LoanData[] }>(`${API}/loans`);
      return res.data.data;
    }
  });
}