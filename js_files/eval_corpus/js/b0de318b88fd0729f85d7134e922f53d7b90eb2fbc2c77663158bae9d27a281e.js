
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v7 = -4294967297 << a2;
FuzzerInjectionPoint(3);
    v7--;
FuzzerInjectionPoint(4);
    v7++;
FuzzerInjectionPoint(5);
    const t2 = 13;
FuzzerInjectionPoint(6);
    t2.b = (4.0 / v7) << a2;
FuzzerInjectionPoint(7);
    return 13;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v13 = f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v13, 13, v13);
FuzzerInjectionPoint(13);