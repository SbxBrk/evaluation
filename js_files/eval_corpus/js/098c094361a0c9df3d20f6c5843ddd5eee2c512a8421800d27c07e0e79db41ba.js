
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = [v1,v1];
FuzzerInjectionPoint(5);
v2.unshift(v1);
FuzzerInjectionPoint(6);
JSON.stringify(v2);