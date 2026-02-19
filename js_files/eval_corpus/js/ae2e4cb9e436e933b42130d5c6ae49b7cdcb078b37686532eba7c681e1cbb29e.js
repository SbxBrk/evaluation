
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(43280);
FuzzerInjectionPoint(2);
try { v2.keys(); } catch (e) {}
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
new C4();
FuzzerInjectionPoint(6);
new BigInt64Array(638781084);