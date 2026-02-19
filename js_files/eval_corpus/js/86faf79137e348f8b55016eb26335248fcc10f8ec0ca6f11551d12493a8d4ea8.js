
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = { get: f3 };
FuzzerInjectionPoint(7);
const v6 = new Proxy(F0, v4);
FuzzerInjectionPoint(8);
new v6(v4, v4, v4, F0);
FuzzerInjectionPoint(9);