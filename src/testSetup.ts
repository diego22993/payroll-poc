import { beforeAll } from "vitest";
import * as allure from "allure-js-commons";
import { clearDB } from "./db";

declare global {
  var allure: typeof import("allure-js-commons");
  function allureMetadata(meta: {
    epic?: string;
    feature?: string;
    story?: string;
    severity?: "blocker" | "critical" | "normal" | "minor" | "trivial";
  }): Promise<void>;
}

globalThis.allure = allure;

globalThis.allureMetadata = async ({ epic, feature, story, severity }) => {
  if (epic) await allure.epic(epic);
  if (feature) await allure.feature(feature);
  if (story) await allure.story(story);
  if (severity) await allure.severity(severity);
};

beforeEach(() => {
  clearDB();
});
