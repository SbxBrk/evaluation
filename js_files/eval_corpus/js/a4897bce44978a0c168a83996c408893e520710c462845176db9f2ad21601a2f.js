
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v9 = (4.0 % (75868986 << a2)) << a2;
FuzzerInjectionPoint(3);
    const t2 = 13;
FuzzerInjectionPoint(4);
    t2.b = v9;
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v10, 13, 13);
FuzzerInjectionPoint(11);