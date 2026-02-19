
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v4 = 29250;
FuzzerInjectionPoint(3);
    ++v4;
FuzzerInjectionPoint(4);
    return Math.floor(v4 / -39525);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1(-39525));
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);