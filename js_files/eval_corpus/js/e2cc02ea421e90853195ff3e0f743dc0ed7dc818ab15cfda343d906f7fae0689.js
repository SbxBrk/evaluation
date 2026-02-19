
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v4 = t0();
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    class C7 {

        constructor(a9, a10) {
FuzzerInjectionPoint(6);
            this(v4);
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    try { new C7(); } catch (e) {}
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5(f5());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();