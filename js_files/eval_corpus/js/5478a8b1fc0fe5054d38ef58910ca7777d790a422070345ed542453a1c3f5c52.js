
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        class C5 {

            constructor(a7, a8, a9) {

                super();

            }

        }

    `;

    eval(v4);

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();