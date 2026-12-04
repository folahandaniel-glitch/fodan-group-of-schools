import { describe, expect, it } from "vitest";
import { findLink, findPhone, moderate } from "@/lib/logic/moderation";

const blocked = (t: string, cfg = {}) => { const r = moderate(t, cfg); return r.ok ? null : r.category; };

describe("chat content rules", () => {
  it("allows ordinary school conversation", () => {
    for (const t of [
      "Good morning. JSS 2 Mathematics test holds on Friday by 10:30.",
      "Please submit the Biology assignment on sexual and asexual reproduction by 2026-12-10.",
      "The PTA meeting is on 12/12/2026. School fees balance is ₦150,000 or N1,500,000 for the year.",
      "Observe the cells with the naked eye first, then use the microscope.",
      "The students from Imo State arrived. Yeye Oge will visit the school.",
      "We were all at the assembly. My dear colleagues, thank you.",
      "Who was the romantic poet that wrote Ode to a Nightingale?",
      "Honey bees produce honey; agriculture class will visit the apiary.",
      "Stupidity is not a word we use; let us be kind.",
    ]) expect(blocked(t), t).toBeNull();
  });
  it("blocks foul language, disguised spellings and Pidgin/Yoruba insults", () => {
    expect(blocked("this is shit")).toBe("profanity");
    expect(blocked("f u c k this")).toBe("profanity");
    expect(blocked("sh1t happens")).toBe("profanity");
    expect(blocked("you be werey")).toBe("profanity");
    expect(blocked("ode olodo")).toBe("profanity");
    expect(blocked("you are stupid!")).toBe("insult");
    expect(blocked("shut up")).toBe("insult");
  });
  it("blocks flirting and grooming language", () => {
    expect(blocked("I love you")).toBe("inappropriate");
    expect(blocked("you look beautiful, send pic")).toBe("inappropriate");
    expect(blocked("come to my house, it is our secret")).toBe("inappropriate");
    expect(blocked("dont tell anyone")).toBe("inappropriate");
  });
  it("blocks contact swapping: phone numbers, e-mail, other apps, links", () => {
    expect(blocked("call 08031234567")).toBe("contact");
    expect(blocked("+234 803 123 4567")).toBe("contact");
    expect(blocked("zero eight zero three one two three four five six seven")).toBe("contact");
    expect(blocked("mail me at ade@gmail.com")).toBe("contact");
    expect(blocked("ade (at) gmail (dot) com")).toBe("contact");
    expect(blocked("chat me on whatsapp")).toBe("contact");
    expect(blocked("see bit.ly/xyz")).toBe("link");
    expect(blocked("https://evil.example.com/x")).toBe("link");
  });
  it("honours approved websites and Developer word lists", () => {
    expect(blocked("Watch https://www.youtube.com/watch?v=1", { allowedDomains: ["youtube.com"] })).toBeNull();
    expect(blocked("open docs.google.com/abc", { allowedDomains: ["google.com"] })).toBeNull();
    expect(blocked("you are a fool", { allowed: ["fool"] })).toBeNull();
    expect(blocked("that is bobo talk", { extraBlocked: ["bobo"] })).toBe("profanity");
  });
  it("does not treat dates, times or money as phone numbers", () => {
    expect(findPhone("2026-12-03 and 2026-12-10 at 10:30")).toBeNull();
    expect(findPhone("₦2,500,000 paid")).toBeNull();
    expect(findPhone("0803 123 4567")).not.toBeNull();
    expect(findLink("score is 12.5 out of 20")).toBeNull();
  });
});

describe("phone numbers after words ending in n", () => {
  it("are caught, while naira amounts still pass", () => {
    for (const t of ["call me on 08031234567", "reach me then 08031234567", "text me again 0803 123 4567"]) expect(findPhone(t), t).not.toBeNull();
    for (const t of ["The fee is N5,000 this term", "Pay N 150000 by Friday", "Bring ₦2,500 for the trip"]) expect(findPhone(t), t).toBeNull();
  });
});
