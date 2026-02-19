
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10;

        i7;

        (() => {

            async function* f11(a12, a13, a14, a15) {

                function F16(a18, a19, a20) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                new F16(a1, a15, undefined);

                const v22 = {};

                const v23 = yield undefined;

                let v24 = 0;

                v24++;

                return v23;

            }

            const v26 = f11();

            v26.next();

            v26.next(f11);

            i7--;

        })()) {

    }

    return a2;

}

const v35 = new Worker(f0, { type: "function" });

v35.getMessage();