// A top-level form POST: the browser leaves this page and goes to `action`.
//
// The sign-in uses it because a post-quantum signed request is several
// kilobytes, which is too large for a URL. `fetch` cannot do this: the
// identity domain must become the page.
export function postForm(action: string, fields: Record<string, string>): void {
  const form = document.createElement("form");
  form.method = "post";
  form.action = action;
  form.hidden = true;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.append(input);
  }
  document.body.append(form);
  form.submit();
  // The submit has taken the values. Without this, a page that the browser
  // restores on "back" would keep the old request.
  form.remove();
}
