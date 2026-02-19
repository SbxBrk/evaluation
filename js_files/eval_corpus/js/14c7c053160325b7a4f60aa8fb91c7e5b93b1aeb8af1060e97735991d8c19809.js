
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = \`

            /a\wa\fb\nc\rd\te\vfkj[\0]/msy;

        \`;

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);