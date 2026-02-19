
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

                new F16(a13, f0, undefined);

                class C22 {

                }

                const v23 = new C22();

                const v24 = C22.__proto__;

                v24.e = v24;

                const v25 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];

                1 | 1;

                v25.constructor;

                v23.constructor;

                const v30 = {};

                const v31 = {};

                const v32 = yield undefined;

                let v33 = 0;

                v33++;

                return v32;

            }

            const v35 = f11();

            v35.next(a2);

            v35.next();

            i7--;

        })()) {

    }

    return a1;

}

const v44 = new Worker(f0, { type: "function" });

v44.getMessage();