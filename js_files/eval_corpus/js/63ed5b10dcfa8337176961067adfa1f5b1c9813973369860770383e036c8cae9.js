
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

                    return f1;

                }

                class C13 extends f12 {

                    #p(a15) {

                    }

                }

                C13();

                try { C13(); } catch (e) {}

                return f12;

            }

            f8(f8);

            f8(f8);

            const v20 = f2();

            Uint8ClampedArray();

            for (const v24 in "2") {

                try {

                } catch(e26) {

                } finally {

                    try {

                    const t0 = "MIN_VALUE";

                    t0("2");

                    } catch (e) {}

                }

                v20();

            }

            return f1;

        }

        for (let v29 = 0; v29 < 5; v29++) {

            ("p").search(f7);

        }

        return C0;

    }

    const v35 = new Worker(f3, { type: "function" });

    v35.getMessage();

    return f1;

}

C0.constructor = f1;

const t47 = C0.constructor;

t47();