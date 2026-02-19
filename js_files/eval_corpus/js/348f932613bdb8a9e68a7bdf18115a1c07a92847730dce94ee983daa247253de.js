
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    F3("number");
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
JSON.parse(JSON.stringify({ type: v0 }));
FuzzerInjectionPoint(9);