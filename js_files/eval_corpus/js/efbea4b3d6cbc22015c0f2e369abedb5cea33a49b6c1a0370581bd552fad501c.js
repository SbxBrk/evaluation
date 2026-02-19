
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    2227607860 = -4294967297;

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
const v4 = { 6: WeakMap, ...v2 };
FuzzerInjectionPoint(6);
const v5 = { ...v4 };