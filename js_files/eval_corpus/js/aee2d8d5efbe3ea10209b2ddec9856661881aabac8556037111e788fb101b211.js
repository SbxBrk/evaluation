
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v4 = new BigUint64Array(129);
FuzzerInjectionPoint(4);
delete C0[v4.reduceRight(Error)];