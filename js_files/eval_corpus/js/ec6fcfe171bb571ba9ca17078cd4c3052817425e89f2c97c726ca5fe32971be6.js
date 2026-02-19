
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        async function f5(a6, a7) {

            const v10 = {

                [Symbol]() {

                },

            };

            await using v11 = a7;

            return a3;

        }

        f5(v4, a2);

    `;

    eval(v4);

    return f0;

}

const v17 = { type: "function" };

const v18 = new Worker(f0, v17);

v18.getMessage(v18, v17, v18, Worker, "function");