
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends f0 {

}
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v9 = this.console;
FuzzerInjectionPoint(8);
    v9.trace(v9, v9, a5, a6);
FuzzerInjectionPoint(9);
    return 1000000000000.0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(C3, 1000000000000.0, -0.0);