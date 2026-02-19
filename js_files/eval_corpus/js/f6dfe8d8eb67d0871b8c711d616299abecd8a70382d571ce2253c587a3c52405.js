
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    const v6 = v5.constructor;
FuzzerInjectionPoint(4);
    `bigint${v6}-2${v5}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f1();
FuzzerInjectionPoint(8);
const v9 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v8, v9, v9);
FuzzerInjectionPoint(11);