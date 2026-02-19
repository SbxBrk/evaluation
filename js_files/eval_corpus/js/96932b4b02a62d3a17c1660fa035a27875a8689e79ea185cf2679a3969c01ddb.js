
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = typeof a2 === "number";
FuzzerInjectionPoint(3);
    const t2 = {};
FuzzerInjectionPoint(4);
    t2.g = a3;
FuzzerInjectionPoint(5);
    const t4 = {};
FuzzerInjectionPoint(6);
    t4.e = v6;
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0();
FuzzerInjectionPoint(10);
f0(v9, v9, v9);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v9, f0, v9);
FuzzerInjectionPoint(13);