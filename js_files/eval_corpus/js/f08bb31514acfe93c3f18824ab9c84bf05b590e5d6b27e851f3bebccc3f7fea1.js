
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(4);
v3.register(C0, "M", Symbol.unscopables);