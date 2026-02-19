
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return arguments;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f1();
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    const v8 = {};
FuzzerInjectionPoint(7);
    v5[121] = -15n;
FuzzerInjectionPoint(8);
    -15n in v8;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(f1);
FuzzerInjectionPoint(15);