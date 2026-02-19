
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = v1.values();
FuzzerInjectionPoint(4);
    const v8 = v7.next;
FuzzerInjectionPoint(5);
    try { v8.apply(Uint32Array, -2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(Map, v1);
FuzzerInjectionPoint(12);