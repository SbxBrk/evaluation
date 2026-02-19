
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = {};
FuzzerInjectionPoint(4);
const v3 = new Proxy(v1, v1);
FuzzerInjectionPoint(5);
v3.isExtensible = f0;
FuzzerInjectionPoint(6);
try { Object.isSealed(v3); } catch (e) {}
FuzzerInjectionPoint(7);