
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = ({}).constructor;
FuzzerInjectionPoint(4);
    v5.entries(v0);
FuzzerInjectionPoint(5);
    return v5.freeze(v0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(v0, f1(f1, v0));
FuzzerInjectionPoint(8);