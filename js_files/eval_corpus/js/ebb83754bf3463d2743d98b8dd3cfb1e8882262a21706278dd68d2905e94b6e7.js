
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10;

        i7;

        (() => {

            async function* f10(a11, a12, a13, a14) {

                const v15 = [];

                async function* f16(a17, a18) {

                    yield* v15;

                    return a14;

                }

                f16().next(f0);

                return f10;

            }

            f10().next(i7);

            i7--;

        })()) {

    }

    return a3;

}

const v29 = new Worker(f0, { type: "function" });

v29.getMessage("function");