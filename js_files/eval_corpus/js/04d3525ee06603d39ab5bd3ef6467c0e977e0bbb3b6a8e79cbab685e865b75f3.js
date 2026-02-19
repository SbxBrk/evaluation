
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return constructor();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 extends f1 {

    e = Symbol;

}
FuzzerInjectionPoint(7);
new C5();
FuzzerInjectionPoint(8);
new C5();