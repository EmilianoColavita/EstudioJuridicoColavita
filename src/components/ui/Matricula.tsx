import { Fragment } from "react";
import { site } from "@/content/site";

// Matrículas del Dr.: si no entran en un renglón, cortan entre una y otra, nunca por la mitad.
export function Matricula() {
  return site.abogado.matricula.split(" · ").map((m, i) => (
    <Fragment key={m}>
      {i > 0 && " · "}
      <span className="whitespace-nowrap">{m}</span>
    </Fragment>
  ));
}
