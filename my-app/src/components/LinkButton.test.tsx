import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { LinkButton } from "./LinkButton";

afterEach(cleanup);

it("renders a named link that opens its destination in a new tab safely", () => {
  const href = "https://example.com/profile";
  const logo = "/github.svg";
  const logoAltText = "GitHub";

  render(
    <LinkButton
      href={href}
      logo={logo}
      logoAltText={logoAltText}
    />
  );

  const link = screen.getByRole("link", { name: logoAltText });

  expect(link.getAttribute("href")).toBe(href);
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")?.split(/\s+/)).toEqual(
    expect.arrayContaining(["noopener", "noreferrer"]),
  );

  const image = screen.getByRole("img", { name: logoAltText });

  expect(image.getAttribute("src")).toBe(logo);
  expect(image.getAttribute("alt")).toBe(logoAltText);
  expect(link.contains(image)).toBe(true);
});