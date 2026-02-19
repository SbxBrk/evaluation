
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = -41082n <= -41082n;
FuzzerInjectionPoint(3);
    e = v5;
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1(-41082n, -41082n, f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v7, -41082n, -41082n);
FuzzerInjectionPoint(10);