
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v6 = new WeakRef(Object);
FuzzerInjectionPoint(4);
v6.constructor = f0;
FuzzerInjectionPoint(5);
gc();
FuzzerInjectionPoint(6);