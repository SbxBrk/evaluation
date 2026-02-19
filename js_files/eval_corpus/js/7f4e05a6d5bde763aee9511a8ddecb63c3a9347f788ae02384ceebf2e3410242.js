
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = new Date(-1024);
FuzzerInjectionPoint(4);
v3.setFullYear(-1024, C1);
FuzzerInjectionPoint(5);
v3.setSeconds();