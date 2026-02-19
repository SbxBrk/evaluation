
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array();
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = v3[7];
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = Math.expm1(v5); } catch (e) {}
FuzzerInjectionPoint(7);
    function f8(a9) {
FuzzerInjectionPoint(8);
        v7 = a9;
FuzzerInjectionPoint(9);
        BigInt(v5);
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f8;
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
FuzzerInjectionPoint(18);