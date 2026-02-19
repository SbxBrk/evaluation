
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v9 = this.console;
FuzzerInjectionPoint(8);
    v9.trace(v9, C0, f4);
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(f1, C0);