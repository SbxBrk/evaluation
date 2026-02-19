
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    let v6 = 45675n & BigInt(-935299709);
FuzzerInjectionPoint(3);
    return v6--;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(-935299709);
FuzzerInjectionPoint(6);
f2(45675n);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);