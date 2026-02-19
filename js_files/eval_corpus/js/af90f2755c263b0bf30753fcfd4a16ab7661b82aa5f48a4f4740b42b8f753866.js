
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v8 = 4294967297 & a2;
FuzzerInjectionPoint(5);
    const t4 = 13;
FuzzerInjectionPoint(6);
    t4.b = (370061.08663904644 - v8) & v8;
FuzzerInjectionPoint(7);
    return 4294967297;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(13, 13, f1);
FuzzerInjectionPoint(10);
const v12 = f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v12, f1, v12);
FuzzerInjectionPoint(13);