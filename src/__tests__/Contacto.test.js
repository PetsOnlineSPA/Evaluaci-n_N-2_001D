import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Contacto from "../pages/Contacto";

test("Muestra error si se intenta enviar el formulario vacío", () => {
  render(<Contacto />);

  const boton = screen.getByText("Enviar");
  fireEvent.click(boton);

  expect(screen.getByText("El nombre es obligatorio.")).toBeInTheDocument();
  expect(screen.getByText("El correo es obligatorio.")).toBeInTheDocument();
  expect(screen.getByText("El mensaje no puede estar vacío.")).toBeInTheDocument();
});

test("Muestra mensaje de éxito al enviar con datos válidos", async () => {
  render(<Contacto />);

  fireEvent.change(screen.getByLabelText(/Nombre:/i), {
    target: { value: "Bruno Catalan" },
  });
  fireEvent.change(screen.getByLabelText(/Correo electrónico:/i), {
    target: { value: "bruno@test.com" },
  });
  fireEvent.change(screen.getByLabelText(/Mensaje:/i), {
    target: { value: "Hola desde la prueba!" },
  });

  const boton = screen.getByText("Enviar");
  fireEvent.click(boton);

  // Espera hasta que el mensaje de éxito aparezca
  await waitFor(() => {
    expect(
      screen.getByText(/Mensaje enviado correctamente/i)
    ).toBeInTheDocument();
  });
});
