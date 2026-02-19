
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(4096);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
try { C3.apply(4096, v2); } catch (e) {}