
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = ("-5")[1];
FuzzerInjectionPoint(3);
    class C4 {

        static n(a6, a7) {
FuzzerInjectionPoint(5);
            this.d = this;
FuzzerInjectionPoint(6);
            "-5" instanceof a6;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    try { C4.n(a1); } catch (e) {}
FuzzerInjectionPoint(10);
    try { C4.n(); } catch (e) {}
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0());
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();