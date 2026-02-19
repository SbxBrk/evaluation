
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(4);
v4.register(C1, -256, Date);
FuzzerInjectionPoint(5);
new Uint16Array(530781784);