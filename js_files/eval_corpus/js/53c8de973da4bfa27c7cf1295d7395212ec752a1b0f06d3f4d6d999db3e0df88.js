
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new Float32Array(113);
FuzzerInjectionPoint(3);
    v5[4] = v5;
FuzzerInjectionPoint(4);
    v5.toSorted(a1);
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    } catch(e7) {
FuzzerInjectionPoint(7);
        class C8 {

        }
FuzzerInjectionPoint(9);
        return C8;
FuzzerInjectionPoint(10);
    } finally {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();