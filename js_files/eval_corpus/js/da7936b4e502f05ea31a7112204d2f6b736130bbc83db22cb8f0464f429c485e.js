
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(129);
FuzzerInjectionPoint(2);
const v4 = v3.reduceRight(Error);
FuzzerInjectionPoint(3);
class C5 {

}
FuzzerInjectionPoint(5);
try { C5.constructor(v4); } catch (e) {}