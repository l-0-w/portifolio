import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { projects } from "../content/portfolio.ts";
import {
  externalLink,
  findProject,
  projectPath,
  projectsSectionHref,
} from "./projects.ts";

const publicRoot = path.join(import.meta.dirname, "../../public");

describe("projetos", () => {
  it("mantém slugs únicos e legíveis no endereço", () => {
    const slugs = projects.map((project) => project.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) {
      assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("encontra o projeto pelo slug e ignora um slug desconhecido", () => {
    assert.equal(findProject("portal-administrativo")?.title, "Portal Administrativo");
    assert.equal(findProject("lume"), undefined);
    assert.equal(findProject("nao-existe"), undefined);
  });

  it("aponta o card para a folha e a volta para a aba de projetos", () => {
    assert.equal(projectPath("lume"), "/projetos/lume");
    assert.equal(projectsSectionHref, "/#projetos");
  });

  it("só expõe link externo quando o href sai do site", () => {
    assert.equal(
      externalLink({ href: "#", title: "Oficina" }),
      null,
    );
    assert.deepEqual(
      externalLink({
        href: "https://lume.app",
        linkLabel: "Experimentar",
        title: "Lume",
      }),
      { href: "https://lume.app", label: "Experimentar" },
    );
    assert.deepEqual(externalLink({ href: "https://tipo.press", title: "Tipo" }), {
      href: "https://tipo.press",
      label: "Abrir Tipo",
    });
  });

  it("entrega a chapa com atributos, ofício e poster", () => {
    for (const project of projects) {
      assert.equal(project.tags.length, 3, project.slug);
      assert.equal(project.marks.length, 4, project.slug);
      assert.ok(project.poster, project.slug);
    }
  });

  it("publica gravura, quando houver, com título, descrição e arquivo", () => {
    for (const project of projects) {
      for (const figure of project.figures) {
        assert.ok(figure.title.trim(), `${project.slug} título`);
        assert.ok(figure.description.trim(), `${project.slug} descrição`);
        assert.ok(figure.alt.trim(), `${project.slug} texto alternativo`);
        assert.equal(figure.src.startsWith("/projetos/"), true);
        assert.equal(
          existsSync(path.join(publicRoot, figure.src)),
          true,
          figure.src,
        );
      }
    }
  });

  it("marca cada projeto como público ou privado e só linka o público", () => {
    for (const project of projects) {
      assert.ok(project.repos.length > 0, `${project.slug} repositórios`);
      for (const repo of project.repos) {
        assert.ok(repo.name.trim(), `${project.slug} nome do repositório`);
      }
      if (project.visibility === "publico") {
        assert.equal(externalLink(project)?.href, project.href, project.slug);
        for (const repo of project.repos) {
          assert.match(repo.href ?? "", /^https:\/\/github\.com\/L-0-W\//, project.slug);
        }
      } else {
        assert.equal(project.visibility, "privado", project.slug);
        assert.equal(externalLink(project), null, `${project.slug} sem link`);
        for (const repo of project.repos) {
          assert.equal(repo.href, undefined, `${project.slug} ${repo.name}`);
        }
      }
    }
  });

  it("não repete repositório entre projetos", () => {
    const names = projects.flatMap((project) =>
      project.repos.map((repo) => repo.name),
    );
    assert.equal(new Set(names).size, names.length);
  });

  it("cobre os 31 repositórios do GitHub, menos o do perfil", () => {
    assert.equal(
      projects.reduce((total, project) => total + project.repos.length, 0),
      31,
    );
  });
});
