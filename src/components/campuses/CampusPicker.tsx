"use client";
import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { campuses } from "@/services/campuses/campus.data";
import { normalizeSearch } from "@/services/campuses/campus.service";
import { useCampus } from "./campus-context";
export function CampusPicker() {
  const { campus, selectCampus } = useCampus();
  const [query, setQuery] = useState("");
  const results = campuses.filter(
    (c) =>
      c.active &&
      normalizeSearch(c.name + " " + c.city + " " + c.region).includes(
        normalizeSearch(query),
      ),
  );
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) setQuery("");
      }}
    >
      <Dialog.Trigger className="campus-chip campus-more">
        Outras unidades <span aria-hidden="true">⌄</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="editorial-backdrop" />
        <Dialog.Popup className="editorial-dialog campus-picker">
          <Dialog.Close
            className="dialog-close"
            aria-label="Fechar escolha de unidade"
          >
            ×
          </Dialog.Close>
          <Dialog.Title>Escolha uma unidade.</Dialog.Title>
          <Dialog.Description>
            Encontre seu campus para ver a programação local.
          </Dialog.Description>
          <label className="campus-search">
            Buscar unidade
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nome, cidade ou região"
            />
          </label>
          <div className="campus-picker-results">
            {results.length ? (
              results.map((item) => (
                <Dialog.Close
                  key={item.id}
                  render={
                    <button type="button" className="campus-picker-option" />
                  }
                  onClick={() => selectCampus(item.id)}
                >
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {item.city ?? item.region}
                      {item.source.status === "pending"
                        ? " · Em confirmação"
                        : ""}
                    </small>
                  </span>
                  <span aria-hidden="true">
                    {campus.id === item.id ? "✓" : "→"}
                  </span>
                </Dialog.Close>
              ))
            ) : (
              <p role="status">Nenhuma unidade encontrada. Tente outro nome.</p>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
