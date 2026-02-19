
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v5 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        for (const v12 in a11) {
FuzzerInjectionPoint(6);
            v5[a11];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(BigUint64Array, v5, f8);
FuzzerInjectionPoint(11);
    f8(BigUint64Array, Int32Array, "qeyDv");
FuzzerInjectionPoint(12);
    return Int32Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);