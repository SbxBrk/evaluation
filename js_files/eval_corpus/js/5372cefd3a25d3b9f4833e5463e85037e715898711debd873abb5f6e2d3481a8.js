
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v6 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    return a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v6.register(C3, -256, f7);
FuzzerInjectionPoint(9);
v6.unregister(v1);