
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.constructor = Symbol;
FuzzerInjectionPoint(2);
const v3 = constructor();
FuzzerInjectionPoint(3);
class C5 {

}
FuzzerInjectionPoint(5);
const v8 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(6);
function f9(a10, a11) {
FuzzerInjectionPoint(7);
    return a11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v8.register(C5, -256, f9);
FuzzerInjectionPoint(10);
v8.unregister(v3);