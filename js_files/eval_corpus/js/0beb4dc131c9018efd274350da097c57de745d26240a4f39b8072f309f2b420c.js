
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    gc();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F1.valueOf = f3;
FuzzerInjectionPoint(8);
F1 <= F1;
FuzzerInjectionPoint(9);
const v7 = {};
FuzzerInjectionPoint(10);