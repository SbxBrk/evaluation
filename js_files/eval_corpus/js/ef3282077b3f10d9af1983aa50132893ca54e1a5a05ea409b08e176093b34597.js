
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = 1073741824;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    eval >>> v2;
FuzzerInjectionPoint(5);
    let v5 = v2 % v2;
FuzzerInjectionPoint(6);
    v5--;
FuzzerInjectionPoint(7);
    eval();
FuzzerInjectionPoint(8);
    return v2;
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