
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f3() {

        return f1;

    }

    function f4(a5, a6, a7) {

        function f8() {

            function f9(a10, a11, a12) {

                function f13() {

                    return a10;

                }

                class C14 extends f13 {

                    #p(a16) {

                    }

                }

                function f17() {

                    return f17;

                }

                try {

                    SharedArrayBuffer.trunc();

                } catch(e19) {

                }

                C14();

                try { C14(); } catch (e) {}

                return a12;

            }

            f9(f8, f9(), a7);

            const v24 = f3();

            Uint8ClampedArray(a6, a7, a5);

            for (const v28 in "2") {

                try {

                } catch(e30) {

                } finally {

                    try {

                    const t0 = "MIN_VALUE";

                    t0(f9, "MIN_VALUE", a6, C0, f9);

                    } catch (e) {}

                }

                v24();

            }

            return f1;

        }

        return ("p").search(f8);

    }

    const v38 = new Worker(f4, { type: "function" });

    v38.getMessage();

    return v38;

}

C0.constructor = f1;

const t50 = C0.constructor;

t50();