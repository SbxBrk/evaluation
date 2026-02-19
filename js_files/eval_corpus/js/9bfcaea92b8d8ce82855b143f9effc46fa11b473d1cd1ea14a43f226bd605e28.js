
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = Array();
FuzzerInjectionPoint(4);
v2[8] = C0;
FuzzerInjectionPoint(5);
JSON.stringify(v2);