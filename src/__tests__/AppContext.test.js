import { renderHook, act } from "@testing-library/react";
import { AppProvider, useApp } from "../context/AppContext";

// 🔹 1. Prueba: contador inicial
test("El contador inicia en 0", () => {
  const { result } = renderHook(() => useApp(), { wrapper: AppProvider });
  expect(result.current.counter).toBe(0);
});

// 🔹 2. Prueba: incremento simple
test("El contador global se incrementa correctamente", () => {
  const { result } = renderHook(() => useApp(), { wrapper: AppProvider });

  expect(result.current.counter).toBe(0); // valor inicial

  act(() => {
    result.current.add();
  });

  expect(result.current.counter).toBe(1); // después de un incremento
});

// 🔹 3. Prueba: incremento acumulativo
test("La función add incrementa en 1 cada vez que se llama", () => {
  const { result } = renderHook(() => useApp(), { wrapper: AppProvider });

  act(() => result.current.add());
  act(() => result.current.add());
  act(() => result.current.add());

  expect(result.current.counter).toBe(3);
});
