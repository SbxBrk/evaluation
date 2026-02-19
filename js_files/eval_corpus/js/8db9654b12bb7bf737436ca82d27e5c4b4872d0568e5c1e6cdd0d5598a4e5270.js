
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = 5.0;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    let v7 = 1742119424n / BigInt(v3);
FuzzerInjectionPoint(5);
    return v7--;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(1742119424n);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);