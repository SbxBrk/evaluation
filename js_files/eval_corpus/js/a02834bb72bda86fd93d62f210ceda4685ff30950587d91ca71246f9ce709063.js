
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #e;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
v1[Symbol.toStringTag] = v1;