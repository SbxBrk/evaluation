
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a4 * a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = 4096n << 4096n;
FuzzerInjectionPoint(6);
new F1(8618, v7 * v7);
FuzzerInjectionPoint(7);