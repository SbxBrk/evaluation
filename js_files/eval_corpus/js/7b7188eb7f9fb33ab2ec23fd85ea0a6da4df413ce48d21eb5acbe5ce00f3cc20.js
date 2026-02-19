
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        /(?:ab|cde)a[a-z]/mudi.test(a2);

        return a4;

    }

    new Worker(f1, { type: "function" });

`;

const v12 = eval(v0);

v12.getMessage(v12, v12, eval);