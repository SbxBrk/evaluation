
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 >>> a3;
FuzzerInjectionPoint(3);
    try { Uint8Array(v4, a2, a3); } catch (e) {}
FuzzerInjectionPoint(4);
    ~v4;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v9, v9);
FuzzerInjectionPoint(11);