
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(129);
FuzzerInjectionPoint(2);
const v4 = [v2,v2];
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    Object.defineProperty(v2, 4, { set: Symbol });
FuzzerInjectionPoint(5);
    return Symbol;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v4.toString = f5;
FuzzerInjectionPoint(8);
try { v4.toString(); } catch (e) {}
FuzzerInjectionPoint(9);