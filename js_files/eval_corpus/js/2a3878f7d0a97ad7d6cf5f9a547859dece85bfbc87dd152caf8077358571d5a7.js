
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = ({}).constructor;
FuzzerInjectionPoint(4);
    v5.create(v5, a2);
FuzzerInjectionPoint(5);
    v5.freeze(v0);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(v0, v0);
FuzzerInjectionPoint(9);
f1(v0);
FuzzerInjectionPoint(10);