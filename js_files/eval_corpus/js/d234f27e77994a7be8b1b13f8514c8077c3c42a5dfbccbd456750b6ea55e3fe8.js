
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1(a3, a4) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    Object.defineProperty(a3, "e", { enumerable: true, set: a4 });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1(f0);
FuzzerInjectionPoint(9);