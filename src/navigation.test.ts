import { describe, expect, it } from "vitest";
import { getNextPath, getPrevPath } from "./navigation";

describe("navigation", () => {
    describe("getNextPath", () => {
        it('returns next sibling in object', () => {
            const root = {
                a: 1,
                b: 2,
                c: 3
            }
            const path = ["a"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual(["b"]);
        });

        it('returns same path if no next sibling in object', () => {
            const root = {
                a: 1,
                b: 2,
                c: 3
            }
            const path = ["c"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual(["c"]);
        });

        it('returns next sibling in array', () => {
            const root = [10, 20, 30];
            const path = [0];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([1]);
        });

        it('returns same path if no next sibling in array', () => {
            const root = [10, 20, 30];
            const path = [2];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([2]);
        });

        it('returns same path for empty path', () => {
            const root = {
                a: 1,
                b: 2
            }
            const path: string[] = [];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([]);
        });

        it('returns next parent sibling if no next sibling', () => {
            const root = {
                a: {
                    a1: 1
                },
                b: {
                    b1: 2
                },
                c: 3
            }
            const path = ["a", "a1"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual(["b"]);
        });

        it('returns next parent item if no next sibling item', () => {
            const root = [
                [10, 20],
                30
            ]
            const path = [0, 1];;
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([1]);
        });

        it('returns next item in nested array', () => {
            const root = [
                [10, 20],
                [30, 40]
            ]
            const path = [0, 0];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([0, 1]);
        });

        it('returns first child key if current has children', () => {
            const root = {
                a: {
                    a1: 1,
                    a2: 2
                },
                b: 3
            }
            const path = ["a"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual(["a", "a1"]);
        });

        it('returns first child index if current has children', () => {
            const root = [
                [1, 2, 3],
                4,
                5
            ]
            const path = [0];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([0, 0]);
        });

        it('returns deepest array item in nested structures', () => {
            const root = {
                a: 1,
                b: [
                    [
                        { a1: [10, 20] },
                    ]
                ],
                c: 40
            }
            const path = ["b"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual(["b", 0, 0, "a1"]);
        });

        it('returns next sibling in nested object with array value', () => {
            const root = [
                {
                    a: 1,
                    b: [{ c: 2 }, 20]
                },
                30
            ]
            const path = [0, "a"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([0, "b"]);
        })

        it('returns deepest array item in a nested object', () => {
            const root = [
                {
                    a: 1,
                    b: [{ c: 2, d: 3 }, 20]
                },
                30
            ]
            const path = [0, "b"];
            const nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([0, "b", 0, "c"]);
        })

        it('returns next sibling item in a nested object', () => {
            const root = [
                {
                    a: 1,
                    b: [{ c: 2, d: 3 }, 20]
                },
                30
            ]
            const path = [0, "b", 0, "c"];
            let nextPath = getNextPath(path, root);
            expect(nextPath).toEqual([0, "b", 0, "d"]);
        })
    });

    describe("getPrevPath", () => {
        it('returns previous sibling in object', () => {
            const root = {
                a: 1,
                b: 2,
                c: 3
            }
            const path = ["c"];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual(["b"]);
        });

        it('returns same path if no previous sibling in object', () => {
            const root = {
                a: 1,
                b: 2,
                c: 3
            }
            const path = ["a"];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual(["a"]);
        });

        it('returns previous sibling in array', () => {
            const root = [10, 20, 30];
            const path = [2];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual([1]);
        });

        it('returns same path if no previous sibling in array', () => {
            const root = [10, 20, 30];
            const path = [0];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual([0]);
        });

        it('returns same path for empty path', () => {
            const root = {
                a: 1,
                b: 2
            }
            const path: string[] = [];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual([]);
        });

        it('returns parent if no previous sibling in object', () => {
            const root = {
                a: 1,
                b: {
                    b1: 2
                },
                c: 3
            }
            const path = ["b", "b1"];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual(["b"]);
        });

        it('returns parent if no previous sibling in array', () => {
            const root = [
                10,
                [20, 30]
            ]
            const path = [1, 0];;
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual([0]);
        });

        it('returns topmost previous parent sibling if no prev sibling in any nested level', () => {
            const root = [
                10,
                [
                    [
                        [
                            20
                        ]
                    ]
                ]
            ]
            const path = [1, 0, 0, 0];
            const previousPath = getPrevPath(path, root);
            expect(previousPath).toEqual([0]);
        });

    });
});
