
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
    const v5 = new Uint8ClampedArray(v3[0]);
FuzzerInjectionPoint(4);
    const v6 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        Int32Array(v6);
FuzzerInjectionPoint(7);
        for (const v10 in v5) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return Int32Array;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v3[0];
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);