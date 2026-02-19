
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -11355n << -11355n;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    -(v1 >> v1);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f2(v1, -11355n, f2);
FuzzerInjectionPoint(6);
f2(-11355n, v1, f2);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2(f2, v8, f2);
FuzzerInjectionPoint(9);