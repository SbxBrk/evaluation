
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ArrayBuffer.isView();
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = "p";
FuzzerInjectionPoint(5);
    t0(a3, v5);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f0();
FuzzerInjectionPoint(10);
t8();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);