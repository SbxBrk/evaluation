
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
C3.__lookupSetter__.apply(0, v2);