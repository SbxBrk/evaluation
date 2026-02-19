
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10;

        i7;

        (() => {

            async function* f11(a12, a13, a14, a15) {

                return yield undefined;

            }

            const v17 = f11();

            v17.next();

            v17.next();

            i7--;

        })()) {

    }

    return f0;

}

const v26 = new Worker(f0, { type: "function" });

v26.getMessage();