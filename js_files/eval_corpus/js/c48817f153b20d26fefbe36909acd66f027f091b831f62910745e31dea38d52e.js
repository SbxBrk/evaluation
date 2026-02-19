
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C9 extends Uint8Array {

    }
FuzzerInjectionPoint(7);
    const v10 = C9.of(Float32Array, C9, C9, f4);
FuzzerInjectionPoint(8);
    v10[3] = v10;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0(f0, f0);
FuzzerInjectionPoint(12);
f0(v11, v11);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();