// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Furkan Köykıran

// Проверки элементов управления сессиями: разметка дерева, обработчики и
// словарные ключи должны быть согласованы между собой.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const tree = read("../src/components/project-tree.ts");
const shellEvents = read("../src/components/shell-events.ts");
const modals = read("../src/components/modals.ts");
const actions = read("../src/state/actions-session.ts");
const en = JSON.parse(read("../src/i18n/en.json"));
const tr = JSON.parse(read("../src/i18n/tr.json"));

test("session rows expose rename and delete controls", () => {
  assert.match(tree, /session-rename/);
  assert.match(tree, /session-delete/);
  assert.match(tree, /data-session-id/);
});

test("tree handlers wire rename and delete to session actions", () => {
  assert.match(shellEvents, /showSessionRenameModal/);
  assert.match(shellEvents, /showConfirmModal\(\{[\s\S]*session\.delete/);
  assert.match(shellEvents, /renameSession\(/);
  assert.match(shellEvents, /deleteSession\(/);
});

test("rename modal and session actions exist", () => {
  assert.match(modals, /showSessionRenameModal/);
  assert.match(actions, /export async function renameSession/);
  assert.match(actions, /export async function deleteSession/);
});

test("session control keys exist in both locales", () => {
  for (const key of ["session.rename", "session.delete", "session.delete.confirm"]) {
    assert.ok(en[key]?.trim(), `en missing ${key}`);
    assert.ok(tr[key]?.trim(), `tr missing ${key}`);
  }
});
