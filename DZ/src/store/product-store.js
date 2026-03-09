import { create } from "zustand";
import { classicApi } from "../api/axios";

// export const useProductsStore = create((set) => ({
//   data: [],
//   loading: false,

//   loadData: async () => {
//     set({ loading: true });

//     const { data } = await classicApi.get("/products");

//     set({ data, loading: false });
//   },
// }));

export const useProductsStore = create((set) => ({
  // 1. Обязательно объявляем начальное состояние!
  data: [],
  loading: false,

  loadData: async () => {
    try {
      set({ loading: true });

      // Делаем запрос к ресурсу /products
      const { data } = await classicApi.get("/products");

      // 2. Сохраняем полученный массив в состояние
      set({ data: data, loading: false });
    } catch (error) {
      console.error("Ошибка при загрузке:", error);
      set({ loading: false });
    }
  },
}));
