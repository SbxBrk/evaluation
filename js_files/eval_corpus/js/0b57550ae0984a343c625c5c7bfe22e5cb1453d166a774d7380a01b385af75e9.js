
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v7 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(4);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(5);
        for (const v14 in a13) {
FuzzerInjectionPoint(6);
            v7[a13];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return a13;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f10(-536870912, -26165n, -536870912);
FuzzerInjectionPoint(11);
    f10(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(12);
    return BigUint64Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(f2);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(-536870912, -26165n, -536870912);
FuzzerInjectionPoint(17);