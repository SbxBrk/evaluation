
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = `
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C0.race(v1, v1, C0, v1, v1);
FuzzerInjectionPoint(6);
    } catch(e3) {
FuzzerInjectionPoint(7);
        function f4(a5, a6) {
FuzzerInjectionPoint(8);
            return f4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
eval(v1);