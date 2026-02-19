
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    for (let i4 = 0.006747058553866703; i4 < 4; i4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f1();
FuzzerInjectionPoint(7);
const v11 = f1(f1, v10);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v11, v10);
FuzzerInjectionPoint(10);