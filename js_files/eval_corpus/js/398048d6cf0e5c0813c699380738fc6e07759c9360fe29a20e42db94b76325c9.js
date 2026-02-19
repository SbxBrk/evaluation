
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0.__proto__ = null;
FuzzerInjectionPoint(4);
    return null;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
v0.slice(v0);
FuzzerInjectionPoint(8);