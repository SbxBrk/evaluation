
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    v4.c = v4;
FuzzerInjectionPoint(4);
    `bigint${v4.constructor}-2${v4}x4Mx`;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0(v7, v7, f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);