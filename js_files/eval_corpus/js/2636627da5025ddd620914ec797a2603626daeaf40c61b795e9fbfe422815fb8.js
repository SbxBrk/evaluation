
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = 144;
FuzzerInjectionPoint(5);
    v2 = t0(144, 144);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    const v5 = new Float64Array(129);
FuzzerInjectionPoint(8);
    v5[9] = v2;
FuzzerInjectionPoint(9);
    return Float64Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);