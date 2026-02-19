
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        BigInt64Array(v1);

        const v4 = \`

            /a\wa\fb\nc\rd\te\vfkj[\0]/msy;

        \`;

    `;

    return eval(v1);

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();