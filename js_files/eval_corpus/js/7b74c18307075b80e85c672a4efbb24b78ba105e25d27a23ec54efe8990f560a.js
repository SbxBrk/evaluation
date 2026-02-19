
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    e = 0n > -41082n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2(0n, 0n, f2());
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);