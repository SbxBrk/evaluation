
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

function f1(a2, a3, a4) {

    function f5() {

        const v6 = f0();

        Uint8ClampedArray();

        for (const v10 in "2") {

            try {

            } catch(e12) {

                function f13() {

                    try {

                    const t0 = "function";

                    t0();

                    } catch (e) {}

                    const v19 = Math.tan(1.2010262472965243e+308 - 1.2010262472965243e+308);

                    v19 + v19;

                }

                f13();

                f13();

                %OptimizeMaglevOnNextCall(f13);

                f13();

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0();

                } catch (e) {}

            }

            v6();

        }

        return a3;

    }

    for (let v26 = 0; v26 < 5; v26++) {

        ("p").search(f5);

    }

    return f1;

}

const v32 = new Worker(f1, { type: "function" });

v32.getMessage(Worker);