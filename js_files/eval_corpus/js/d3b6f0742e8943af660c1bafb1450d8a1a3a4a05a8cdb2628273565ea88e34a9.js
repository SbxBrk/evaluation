
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return Date;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v4.register(C1, -256, f5);
FuzzerInjectionPoint(8);
v4.unregister(f5);