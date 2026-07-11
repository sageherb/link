import { describe, expect, it } from "vitest";
import * as path from "./path";

describe("vitest 러너 스모크", () => {
  it("src 모듈을 해석하고 실행한다", () => {
    expect(typeof path.createPath).toBe("function");
    expect(typeof path.mergeGraphs).toBe("function");
    expect(typeof path.connectEdge).toBe("function");
  });
});
