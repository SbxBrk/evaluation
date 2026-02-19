
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        function f1(a2, a3) {
FuzzerInjectionPoint(4);
            return f1;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    } catch(e4) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v0);
FuzzerInjectionPoint(10);