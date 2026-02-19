
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Float64Array(C0, C0, Float64Array);
FuzzerInjectionPoint(4);
const t3 = v2.__proto__;
FuzzerInjectionPoint(5);
t3.__proto__ = C0;