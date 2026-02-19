
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 >>> a3;
FuzzerInjectionPoint(3);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(5);
            super.n();
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    return v4 != v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();