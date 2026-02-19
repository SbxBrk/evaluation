
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v15 = {

            valueOf() {

                async function* f8(a9, a10, a11) {

                    yield* [await "dNd",Float32Array,a3];

                }

                f8();

            },

        };

    }

    for (let v16 = 0; v16 < 5; v16++) {

        ("p").search(f4);

    }

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage();