
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v3 = new Int16Array(2891);
FuzzerInjectionPoint(4);
        for (const v4 in v3) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f5(a6, a7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    } catch(e8) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v0);
FuzzerInjectionPoint(12);