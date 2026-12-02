"use client";
import { dialogStyles } from "@/components/detail-dialog/dialog.styles";
import { campusesStyles } from "@/shared/campuses/styles";
import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { campuses, normalizeSearch } from "@/shared/campuses/model";

import { useCampus } from "../hooks/campus-context";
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
      <Dialog.Trigger
        className={cn("campus-chip campus-more", campusesStyles.campusChip)}
      >
        Outras unidades <span aria-hidden="true">⌄</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn("editorial-backdrop", dialogStyles.editorialBackdrop)}
        />
        <Dialog.Popup
          className={cn(
            "editorial-dialog campus-picker min-w-0 [overflow-wrap:anywhere]",
            continuityStyles.editorialDialog,
            campusesStyles.campusPicker,
            dialogStyles.editorialDialog,
          )}
        >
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
          <label className={cn("campus-search", campusesStyles.campusSearch)}>
            Buscar unidade
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nome, cidade ou região"
            />
          </label>
          <div
            className={cn(
              "campus-picker-results",
              campusesStyles.campusPickerResults,
            )}
          >
            {results.length ? (
              results.map((item) => (
                <Dialog.Close
                  key={item.id}
                  render={
                    <button
                      type="button"
                      className={cn(
                        "campus-picker-option",
                        campusesStyles.campusPickerOption,
                      )}
                    />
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
