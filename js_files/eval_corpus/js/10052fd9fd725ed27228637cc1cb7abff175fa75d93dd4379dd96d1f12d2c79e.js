
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        const v2 = \`

            const v3 = \\\`

                /a(?:b)xa\ud808\udf45*/musy;

            \\\`;

        \`;

    `;

    return eval(v1);

}

const v9 = { type: "function" };

const v10 = new Worker(f0, v9);

v10.getMessage(v10, v9, v9, Worker, "function");