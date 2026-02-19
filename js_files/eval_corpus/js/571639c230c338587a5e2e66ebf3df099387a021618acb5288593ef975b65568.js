
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static 3552919542 = 0.0;

}
FuzzerInjectionPoint(4);
const v3 = new Proxy(C1, C1);
FuzzerInjectionPoint(5);
const v4 = { ...v3 };