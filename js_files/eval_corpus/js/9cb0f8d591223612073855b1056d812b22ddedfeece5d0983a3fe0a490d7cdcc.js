
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a7;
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
    v10[3] = v10;
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v12, v11);