
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a4 & a2;
FuzzerInjectionPoint(3);
    let v7 = 4.0 * v6;
FuzzerInjectionPoint(4);
    v7--;
FuzzerInjectionPoint(5);
    const t3 = 13;
FuzzerInjectionPoint(6);
    t3.b = v7;
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(f1, f1, v9);
FuzzerInjectionPoint(13);