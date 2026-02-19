
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2() {

        return f1;

    }

    function f3(a4, a5, a6) {

        function f7() {

            function f8(a9, a10, a11) {

                function f12() {

                    return a4;

                }

                class C13 extends f12 {

                    #p(a15) {

                    }

                }

                Uint16Array(a11, a5);

                constructor();

                C13();

                try { C13(); } catch (e) {}

                return C0;

            }

            const v22 = f8();

            function F23() {

                if (!new.target) { throw 'must be called with new'; }

                try {

                    function f25(a26, a27, a28, a29) {

                        Object.defineProperty(a26, Symbol, { configurable: true, enumerable: true, value: f25 });

                        a26 + a29;

                        return Symbol;

                    }

                    function f32() {

                        return f32;

                    }

                    function f33(a34) {

                        return this;

                    }

                    Object.defineProperty(f25, "valueOf", { configurable: true, enumerable: true, get: f32, set: f33 });

                    f25();

                } catch(e36) {

                }

            }

            const v37 = F23();

            const v38 = v37(v37, f8, v37);

            f8(f8, f1, v37);

            const v40 = f2();

            Uint8ClampedArray();

            for (const v44 in "2") {

                try {

                } catch(e46) {

                } finally {

                    try {

                    const t0 = "MIN_VALUE";

                    t0(f2);

                    } catch (e) {}

                }

                v40();

                function f49(a50, a51, a52) {

                    !(!({})[2]);

                    return v38;

                }

            }

            return v22;

        }

        return ("p").search(f7);

    }

    const v62 = new Worker(f3, { type: "function" });

    v62.getMessage();

    return Worker;

}

C0.constructor = f1;

const t71 = C0.constructor;

t71();