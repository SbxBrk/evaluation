
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        /\cj\cJ\ci\cI\ck\cK\xed\xa0\x80/vi;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);