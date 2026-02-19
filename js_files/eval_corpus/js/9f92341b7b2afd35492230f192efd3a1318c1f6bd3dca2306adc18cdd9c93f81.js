
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [];
FuzzerInjectionPoint(3);
    const v8 = [190150727,Map];
FuzzerInjectionPoint(4);
    const v9 = [v8,Map,-7.953914561641313];
FuzzerInjectionPoint(5);
    try { v8(Map, ...v8, ...v9, ...v4); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f0();
FuzzerInjectionPoint(8);
const v12 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v12, v11, f0);
FuzzerInjectionPoint(11);