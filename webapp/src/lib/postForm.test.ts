import { afterEach, describe, expect, it, vi } from "vitest";
import { postForm } from "./postForm";

afterEach(() => vi.restoreAllMocks());

describe("postForm", () => {
  it("posts the fields in the body and leaves nothing in the page", () => {
    let sent: { method: string; action: string; fields: Record<string, string>; attached: boolean } | undefined;
    vi.spyOn(HTMLFormElement.prototype, "submit").mockImplementation(function (this: HTMLFormElement) {
      const inputs = [...this.querySelectorAll("input")];
      sent = {
        method: this.method,
        action: this.action,
        fields: Object.fromEntries(inputs.map((i) => [i.name, i.value])),
        // A browser ignores submit() on a form that is not in the document.
        attached: this.isConnected,
      };
    });

    postForm("https://idp.test/auth/authorize", { signed_request: "a+b/c=&d" });

    expect(sent).toEqual({
      method: "post",
      action: "https://idp.test/auth/authorize",
      fields: { signed_request: "a+b/c=&d" },
      attached: true,
    });
    expect(document.querySelector("form")).toBeNull();
  });
});
