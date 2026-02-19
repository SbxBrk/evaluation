
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = a3 & a1;
FuzzerInjectionPoint(3);
    const v6 = 4.0 * v5;
FuzzerInjectionPoint(4);
    v6 != v6;
FuzzerInjectionPoint(5);
    const v10 = Array(122);
FuzzerInjectionPoint(6);
    const v11 = { __proto__: v10 };
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v13 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v13, v13, v13);
FuzzerInjectionPoint(13);