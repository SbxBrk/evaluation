
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        eval("sign");
FuzzerInjectionPoint(4);
    } catch(e4) {
FuzzerInjectionPoint(5);
        e4.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v0);
FuzzerInjectionPoint(9);