
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 255 - 255;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v9 = -(-(v1 / 268435440));
FuzzerInjectionPoint(4);
    v9 <= v9;
FuzzerInjectionPoint(5);
    return 255;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f2();
FuzzerInjectionPoint(8);
const v12 = f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v11, v12, v1);
FuzzerInjectionPoint(11);