
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v2 = this.console;
FuzzerInjectionPoint(3);
    v2.trace(v2, v0);
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
        return a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v0);
FuzzerInjectionPoint(10);