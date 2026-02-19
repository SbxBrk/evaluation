
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new WeakMap();
FuzzerInjectionPoint(4);
v2.set(C0);
FuzzerInjectionPoint(5);
gc({});