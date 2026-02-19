
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = {};
FuzzerInjectionPoint(4);
const v2 = v1.constructor;
FuzzerInjectionPoint(5);
v2.value = C0;
FuzzerInjectionPoint(6);
v2.defineProperty(v2, v1, v2);