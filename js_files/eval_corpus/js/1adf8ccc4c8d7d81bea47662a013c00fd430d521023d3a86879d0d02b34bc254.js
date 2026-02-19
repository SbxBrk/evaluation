
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [21788,3,4294967295,10000,10,-128,536870887,-366696903,5,268435456];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v5 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(5);
v5.register(v0);
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v5.register(C2, -256, f7);
FuzzerInjectionPoint(10);
v5.unregister(f7);