
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        class C5 {

        }

        /\xed\xb0\x80+/mdvsgiy;

        return C5;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);