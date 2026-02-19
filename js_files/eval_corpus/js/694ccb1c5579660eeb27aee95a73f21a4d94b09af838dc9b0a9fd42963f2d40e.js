
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(129);
FuzzerInjectionPoint(2);
const v5 = v4.reduceRight(Error);
FuzzerInjectionPoint(3);
v5.name = "test";
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
try { C6.constructor(v5); } catch (e) {}