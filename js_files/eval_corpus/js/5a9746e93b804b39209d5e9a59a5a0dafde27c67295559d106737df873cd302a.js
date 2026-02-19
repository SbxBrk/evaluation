
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (536870889).constructor;
FuzzerInjectionPoint(2);
class C2 extends v1 {

}
FuzzerInjectionPoint(4);
const v3 = C2.prototype;
FuzzerInjectionPoint(5);
try { v3.toLocaleString(536870889, v3, v1); } catch (e) {}