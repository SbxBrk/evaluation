
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    let v6 = 45675n & BigInt(4294967295);
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2(45675n);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(f2);
FuzzerInjectionPoint(10);