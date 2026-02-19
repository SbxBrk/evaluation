
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = -4294967297;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    const t2 = 13;
FuzzerInjectionPoint(5);
    t2.b = (4.0 / (v5 & a2)) << a2;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1, 13, v11);
FuzzerInjectionPoint(12);