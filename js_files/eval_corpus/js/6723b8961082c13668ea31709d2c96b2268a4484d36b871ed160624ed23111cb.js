
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = undefined % undefined;
FuzzerInjectionPoint(3);
    const t2 = ("p").constructor;
FuzzerInjectionPoint(4);
    new t2(v4);
FuzzerInjectionPoint(5);
    const v10 = new Map();
FuzzerInjectionPoint(6);
    const v11 = v10.get(256);
FuzzerInjectionPoint(7);
    return v11 ?? v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f0();
FuzzerInjectionPoint(10);
const v14 = f0(f0, v13);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v14, v13);
FuzzerInjectionPoint(13);