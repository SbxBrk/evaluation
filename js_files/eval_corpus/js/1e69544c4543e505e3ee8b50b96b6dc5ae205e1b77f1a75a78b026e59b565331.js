
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let [i16, i17] = (() => {

            function f5(a6) {

                const v8 = arguments.constructor;

                new Uint8Array(268435439);

                v8.seal(arguments);

                return a3;

            }

            f5(3868);

            return [0, 10];

        })();

        i17;

        (() => {

            async function* f20(a21, a22, a23, a24) {

                return f0;

            }

            f20(i16, f0, i16, i17).next();

            i17--;

        })()) {

    }

    return f0;

}

const v33 = new Worker(f0, { type: "function" });

v33.getMessage();