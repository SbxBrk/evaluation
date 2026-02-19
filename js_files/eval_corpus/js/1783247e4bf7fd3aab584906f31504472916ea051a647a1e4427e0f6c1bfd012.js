
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (const v5 in this) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    return this;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function F7() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);