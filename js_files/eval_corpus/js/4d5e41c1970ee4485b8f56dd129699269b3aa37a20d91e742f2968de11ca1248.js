
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        throw 512;

        return v1;

    }

    new Worker(f2, { type: "function" });

`;

eval(v1).getMessage();