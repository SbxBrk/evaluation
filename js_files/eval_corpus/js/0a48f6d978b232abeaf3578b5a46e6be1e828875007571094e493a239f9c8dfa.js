
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    `bigint${v5}-2${v5}x4Mx${-1}Osvx`;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
const v8 = f1(f1, f1, -1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v8, -1, -1);
FuzzerInjectionPoint(10);