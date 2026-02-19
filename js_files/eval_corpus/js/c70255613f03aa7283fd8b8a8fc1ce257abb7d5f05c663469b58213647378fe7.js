
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return 512;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = new Proxy(F1, { get: f4 });
FuzzerInjectionPoint(8);
v7[6] += 6;
FuzzerInjectionPoint(9);