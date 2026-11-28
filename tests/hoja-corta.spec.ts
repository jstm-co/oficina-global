import { describe, expect, it } from "vitest";
import { HOJAS, hojaCorta } from "../src/ui/sprites.js";

describe("hojaCorta", () => {
  it("deja igual lo que no es una imagen incrustada en base64", () => {
    expect(hojaCorta("/ruta/hoja.png")).toBe("/ruta/hoja.png");
    expect(hojaCorta("data:image/svg+xml,<svg/>")).toBe("data:image/svg+xml,<svg/>");
  });

  it("cambia la imagen incrustada por una dirección corta a los mismos bytes", async () => {
    const corta = hojaCorta("data:image/png;base64,AQIDBA==");
    expect(corta.startsWith("blob:")).toBe(true);
    const r = await fetch(corta);
    expect(r.headers.get("content-type")).toBe("image/png");
    expect(Array.from(new Uint8Array(await r.arrayBuffer()))).toEqual([1, 2, 3, 4]);
  });

  it("las hojas que leen los sprites no llevan la imagen incrustada: cada recálculo de estilos volvería a leerla", () => {
    for (const hoja of Object.values(HOJAS)) expect(hoja.length).toBeLessThan(200);
  });
});
