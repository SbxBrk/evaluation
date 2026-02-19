
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            const v9 = Symbol.dispose;

            const v11 = {

                [v9]() {

                },

            };

            using v12 = v11;

            return v4;

        }

        f5(a1, f0);

    `;

    eval(v4);

    return f0;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();