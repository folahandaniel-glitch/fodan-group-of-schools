import { describe, expect, it } from "vitest";
import { DEFAULT_CHAT_SETTINGS, DEFAULT_GROUPS, canDirect, normaliseChatSettings, parseMentions, plainText, qualifies, withinWindow } from "@/lib/logic/chat-policy";

const p = (role: string, extra: string[] = [], classIds: string[] = []) => ({ id: role, role, roles: [role, ...extra], classIds });
const group = (k: string) => DEFAULT_GROUPS.find((g) => g.key === k)!.rule;

describe("automatic groups", () => {
  it("creates the agreed default groups including PTA", () => {
    expect(DEFAULT_GROUPS.map((g) => g.key)).toEqual(["management", "teaching", "academics", "bursary", "admissions", "hr", "ict", "nonteaching", "general", "pta"]);
  });
  it("puts every staff member and every parent in PTA, never students", () => {
    for (const r of ["teacher", "support_staff", "bursar", "principal", "librarian", "super_admin", "developer"]) expect(qualifies(p(r), group("pta")), r).toBe(true);
    expect(qualifies(p("parent"), group("pta"))).toBe(true);
    expect(qualifies(p("student"), group("pta"))).toBe(false);
  });
  it("keeps parents and students out of staff groups", () => {
    for (const k of ["management", "teaching", "general", "bursary", "nonteaching"]) {
      expect(qualifies(p("parent"), group(k)), k).toBe(false);
      expect(qualifies(p("student"), group(k)), k).toBe(false);
    }
  });
  it("matches role groups by any of a person's roles", () => {
    expect(qualifies(p("senior_staff", ["class_teacher"]), group("teaching"))).toBe(true);
    expect(qualifies(p("accountant"), group("teaching"))).toBe(false);
    expect(qualifies(p("accountant"), group("bursary"))).toBe(true);
  });
  it("class groups hold that class's students and teachers only", () => {
    const rule = { kind: "class" as const, classId: "c1" };
    expect(qualifies(p("student", [], ["c1"]), rule)).toBe(true);
    expect(qualifies(p("student", [], ["c2"]), rule)).toBe(false);
    expect(qualifies(p("teacher", [], ["c1"]), rule)).toBe(true);
    expect(qualifies(p("parent"), rule)).toBe(false);
  });
});

describe("private chat policy", () => {
  const d = DEFAULT_CHAT_SETTINGS.dm;
  const u = (id: string, role: string) => ({ id, role });
  it("defaults: staff↔staff and parent↔staff on; parent↔parent and student↔student off", () => {
    expect(canDirect(u("a", "teacher"), u("b", "bursar"), d)).toBe(true);
    expect(canDirect(u("a", "parent"), u("b", "teacher"), d)).toBe(true);
    expect(canDirect(u("a", "parent"), u("b", "parent"), d)).toBe(false);
    expect(canDirect(u("a", "student"), u("b", "student"), d)).toBe(false);
  });
  it("students reach only their own teachers by default; never other people's parents", () => {
    expect(canDirect(u("s", "student"), u("t", "teacher"), d, { teachesA: ["t"] })).toBe(true);
    expect(canDirect(u("s", "student"), u("x", "teacher"), d, { teachesA: ["t"] })).toBe(false);
    expect(canDirect(u("t", "teacher"), u("s", "student"), d, { teachesB: ["t"] })).toBe(true);
    expect(canDirect(u("s", "student"), u("p", "parent"), { ...d, parentParent: true, studentStudent: true })).toBe(false);
  });
  it("anyone can reach the Developer and moderators", () => {
    expect(canDirect(u("s", "student"), u("d", "developer"), d)).toBe(true);
    expect(canDirect(u("p", "parent"), u("m", "teacher"), { ...d, parentStaff: false }, { bIsModerator: true })).toBe(true);
    expect(canDirect(u("a", "teacher"), u("a", "teacher"), d)).toBe(false);
  });
});

describe("settings and helpers", () => {
  it("normalises bad input to safe defaults", () => {
    const s = normaliseChatSettings({ editWindowMin: -5, retentionDays: 2, dm: { studentStaff: "everyone" }, extraBlocked: "Bobo, Mumu\nX" });
    expect(s.editWindowMin).toBe(0);
    expect(s.retentionDays).toBe(30);
    expect(s.dm.studentStaff).toBe("own_teachers");
    expect(s.extraBlocked).toEqual(["bobo", "mumu", "x"]);
  });
  it("keeps only mentions of real members", () => {
    const a = "11111111-1111-1111-1111-111111111111", b = "22222222-2222-2222-2222-222222222222";
    expect(parseMentions(`hi @[Ade Bello](${a}) and @[Eve](${b})`, new Set([a]))).toEqual([a]);
    expect(plainText(`hi @[Ade Bello](${a})`)).toBe("hi @Ade Bello");
  });
  it("limits edits to the window", () => {
    expect(withinWindow(new Date(Date.now() - 5 * 60_000), 15)).toBe(true);
    expect(withinWindow(new Date(Date.now() - 20 * 60_000), 15)).toBe(false);
  });
});
