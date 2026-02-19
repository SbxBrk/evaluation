
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v3 = new WeakMap();
FuzzerInjectionPoint(3);
v3.length = v0;
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
try { C4.apply(Map, v3); } catch (e) {}