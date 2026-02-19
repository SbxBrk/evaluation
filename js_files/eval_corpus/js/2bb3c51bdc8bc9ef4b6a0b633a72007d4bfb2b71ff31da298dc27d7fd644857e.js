
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    a2.pop = a2;
FuzzerInjectionPoint(4);
    ({}).constructor.freeze(v0);
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);
f1(v0);
FuzzerInjectionPoint(9);