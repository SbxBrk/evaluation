
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(3);
    try { v5.filter(); } catch (e) {}
FuzzerInjectionPoint(4);
    v5[7] = -9007199254740992;
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0();
FuzzerInjectionPoint(8);
const v8 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v8, v7, v8);
FuzzerInjectionPoint(11);