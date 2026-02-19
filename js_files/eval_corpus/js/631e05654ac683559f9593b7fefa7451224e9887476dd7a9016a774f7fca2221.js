
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    return gc();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0.toString = f1;
FuzzerInjectionPoint(7);
("116124588").link(C0);