
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(15);
FuzzerInjectionPoint(2);
v2.lastIndexOf();
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
C4.__proto__.bind();