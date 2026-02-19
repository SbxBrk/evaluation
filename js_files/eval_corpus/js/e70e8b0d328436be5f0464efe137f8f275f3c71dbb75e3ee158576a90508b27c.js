
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 extends constructor().Intl.DateTimeFormat {

}
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    with (C4) {
FuzzerInjectionPoint(5);
        try { h.flat(); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
let h = f5;