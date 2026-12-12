import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  craftMarks,
  posterIds,
  projects,
  rosterSlots,
} from "../content/portfolio.ts";
import {
  buildRoster,
  initialSelection,
  pageCount,
  pageItems,
  pageOf,
  rosterPageSize,
  selectRoster,
  selectedProject,
} from "./roster.ts";

describe("elenco", () => {
  const items = buildRoster(projects, rosterSlots);

  it("põe todos os projetos no elenco, com o portal na frente", () => {
    assert.equal(items.length, projects.length);
    assert.equal(items[0].id, "portal-administrativo");
    for (const project of projects) {
      const found = items.find((item) => item.id === project.slug);
      assert.equal(found?.kind, "project");
    }
  });

  it("abre no projeto marcado como novo", () => {
    assert.equal(initialSelection(items), "portal-administrativo");
    const fresh = items.filter((item) => item.kind === "project" && item.fresh);
    assert.deepEqual(
      fresh.map((item) => item.id),
      ["portal-administrativo"],
    );
  });

  it("troca só entre projetos abertos", () => {
    const portal = projects[0];
    const mixed = buildRoster(
      [
        { ...portal, slug: "um" },
        { ...portal, slug: "dois", mark: undefined },
      ],
      [
        { kind: "project", slug: "um" },
        { kind: "project", slug: "dois" },
        { kind: "held", id: "gaveta", title: "Gaveta" },
        { kind: "sealed", id: "reserva" },
      ],
    );
    assert.equal(selectRoster(mixed, "um", "dois"), "dois");
    assert.equal(selectRoster(mixed, "dois", "um"), "um");
    assert.equal(selectRoster(mixed, "um", "gaveta"), "um");
    assert.equal(selectRoster(mixed, "um", "reserva"), "um");
    assert.equal(selectRoster(mixed, "um", "ausente"), "um");
    assert.equal(selectedProject(items, "portal-administrativo").title, "Portal Administrativo");
  });

  it("recusa um slug que não está no caderno", () => {
    assert.throws(() =>
      buildRoster(projects, [{ kind: "project", slug: "ausente" }]),
    );
  });

  it("dá três atributos, quatro ofícios e um poster a cada projeto", () => {
    for (const project of projects) {
      assert.deepEqual(new Set(project.tags).size, 3, project.slug);
      for (const tag of project.tags) assert.ok(tag.trim(), project.slug);
      assert.equal(project.marks.length, 4, project.slug);
      for (const mark of project.marks) {
        assert.ok(craftMarks.includes(mark), mark);
      }
      assert.ok(posterIds.includes(project.poster), project.poster);
    }
  });

  it("separa a grade em páginas de 4×3 (largura × altura) sem perder nem repetir ninguém", () => {
    assert.equal(rosterPageSize, 12);
    const pages = pageCount(items);
    assert.equal(pages, Math.ceil(items.length / 12));
    const ids = Array.from({ length: pages }, (_, page) =>
      pageItems(items, page).map((item) => item.id),
    ).flat();
    assert.deepEqual(ids, items.map((item) => item.id));
    assert.ok(pageItems(items, 0).length <= 12);
  });

  it("segura a página fora do intervalo e acha a página de cada retrato", () => {
    assert.deepEqual(pageItems(items, -3), pageItems(items, 0));
    assert.deepEqual(pageItems(items, 99), pageItems(items, pageCount(items) - 1));
    assert.equal(pageOf(items, items[0].id), 0);
    assert.equal(pageOf(items, items[items.length - 1].id), pageCount(items) - 1);
    assert.equal(pageOf(items, "ausente"), 0);
  });
});
