
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    new Uint16Array(f2);
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
eval(v1);
FuzzerInjectionPoint(8);