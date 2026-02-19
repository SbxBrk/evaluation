
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = ("-5").toLowerCase();
FuzzerInjectionPoint(3);
    v3[0] = v3;
FuzzerInjectionPoint(4);
    class C4 {

        static n(a6, a7) {
FuzzerInjectionPoint(6);
            this.prototype = this;
FuzzerInjectionPoint(7);
            this.d = C4;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    try { C4.n(a1, "-5"); } catch (e) {}
FuzzerInjectionPoint(11);
    return C4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v10);