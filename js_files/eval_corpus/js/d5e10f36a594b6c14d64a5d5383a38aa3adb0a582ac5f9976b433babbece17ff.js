
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Uint8Array.length;
FuzzerInjectionPoint(3);
    ~v2;
FuzzerInjectionPoint(4);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(6);
            super.p();
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    g = v2;
FuzzerInjectionPoint(10);
    return g;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();