
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10;

        i7;

        (() => {

            async function* f11(a12, a13, a14, a15) {

                const v16 = yield undefined;

                let v17 = 0;

                v17++;

                return v16;

            }

            const v19 = f11(f11, undefined, f11, a3);

            v19.next();

            v19.next();

            i7--;

        })()) {

    }

    return f0;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage();