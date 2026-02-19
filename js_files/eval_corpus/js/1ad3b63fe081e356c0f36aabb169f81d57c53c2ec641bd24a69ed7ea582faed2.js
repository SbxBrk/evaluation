
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = -128;
FuzzerInjectionPoint(3);
    eval >>> v2;
FuzzerInjectionPoint(4);
    let v4 = v2 % v2;
FuzzerInjectionPoint(5);
    --v4;
FuzzerInjectionPoint(6);
    --v2;
FuzzerInjectionPoint(7);
    eval();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);