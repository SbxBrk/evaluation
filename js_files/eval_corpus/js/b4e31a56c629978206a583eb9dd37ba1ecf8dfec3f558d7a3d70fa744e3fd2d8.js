
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        a4(v1);
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { f2(); } catch (e) {}
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v0);
FuzzerInjectionPoint(10);