
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0];
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    new Set(v1);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3();
FuzzerInjectionPoint(10);