
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = new Proxy(C1, Reflect);
FuzzerInjectionPoint(4);
v3.c = v3;
FuzzerInjectionPoint(5);
const v4 = { ...v3 };