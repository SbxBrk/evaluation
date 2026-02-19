
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = \`

            /wP\u{12345}\u{23456}/vsgi;

        \`;

        /(?<a>.)\k<a>/dvsgi.exec(v5);

        return a2;

    }

    const v12 = new Worker(f1, { type: "function" });

    v12.getMessage(v0, v0, v0, v0, v12);

`;

eval(v0);