
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = 4294967297 & (a2 >>>= 370061.08663904644);
FuzzerInjectionPoint(3);
    const t2 = 13;
FuzzerInjectionPoint(4);
    t2.b = (370061.08663904644 - v7) & v7;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v11 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v11, 13, v11);
FuzzerInjectionPoint(11);