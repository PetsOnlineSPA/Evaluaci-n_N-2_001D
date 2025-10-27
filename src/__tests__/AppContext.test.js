import { renderHook, act } from "@testing-library/react";
import { AppProvider, useApp } from "../context/AppContext";

test("El contador global se incrementa correctamente", () => {
  const { result } = renderHook(() => useApp(), { wrapper: AppProvider });

  expect(result.current.counter).toBe(0); // valor inicial

  act(() => {
    result.current.add();
  });

  expect(result.current.counter).toBe(1); // después de un incremento
});
