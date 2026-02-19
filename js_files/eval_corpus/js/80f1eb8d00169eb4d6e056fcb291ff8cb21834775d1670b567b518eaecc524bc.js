
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
[64,-778234549,54222,15,-167190513,3,4,1073741824];
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);