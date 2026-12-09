import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { LinkButton } from "./LinkButton";

afterEach(cleanup);

it("renders a named link that opens its destination in a new tab safely", () => {
  const href = "https://example.com/profile";

  render(<LinkButton href={href}>View my profile</LinkButton>);

  const link = screen.getByRole("link", { name: "View my profile" });
  expect(link.getAttribute("href")).toBe(href);
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")?.split(/\s+/)).toEqual(
    expect.arrayContaining(["noopener", "noreferrer"]),
  );
});
