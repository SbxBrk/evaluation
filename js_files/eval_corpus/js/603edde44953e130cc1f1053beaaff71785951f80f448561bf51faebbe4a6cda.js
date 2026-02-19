
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        class C5 {

        }

        try { C5(); } catch (e) {}

        try {

        } catch(e7) {

            for (let [i11, i12] = (() => {

                    try {

                    } catch(e10) {

                    }

                    return [0, 10];

                })();

                (() => {

                    class C13 {

                    }

                    return i11;

                })();

                ) {

            }

        }

    `;

    eval(v4);

}

const v23 = new Worker(f0, { type: "function" });

v23.getMessage();