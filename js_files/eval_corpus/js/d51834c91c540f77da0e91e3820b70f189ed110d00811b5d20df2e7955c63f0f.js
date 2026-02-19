
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        f5(C0, C0, f1);
FuzzerInjectionPoint(9);
    } catch(e10) {
FuzzerInjectionPoint(10);
        try { a7(f1, e10, f1, a6, C0, ...a7); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(C0, f1, f5);