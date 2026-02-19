
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = C1.length;
FuzzerInjectionPoint(4);
const v4 = new Uint8Array(3);
FuzzerInjectionPoint(5);
v4.lastIndexOf(v2);