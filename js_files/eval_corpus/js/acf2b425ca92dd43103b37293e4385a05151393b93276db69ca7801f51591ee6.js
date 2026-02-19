
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    a7.f &= 512;
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1.toString = f6;
FuzzerInjectionPoint(9);
this.console.timeEnd(f1);
FuzzerInjectionPoint(10);