
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = new Map(a1);
FuzzerInjectionPoint(3);
    let v4;
FuzzerInjectionPoint(4);
    try { v4 = v3.set(a1, f0); } catch (e) {}
FuzzerInjectionPoint(5);
    v4.values(a1, v4);
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);