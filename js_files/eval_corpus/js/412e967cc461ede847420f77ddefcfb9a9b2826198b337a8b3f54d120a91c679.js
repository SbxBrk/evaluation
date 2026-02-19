
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -45310;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v4 = -128 % v0;
FuzzerInjectionPoint(4);
    --v4;
FuzzerInjectionPoint(5);
    --v0;
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);