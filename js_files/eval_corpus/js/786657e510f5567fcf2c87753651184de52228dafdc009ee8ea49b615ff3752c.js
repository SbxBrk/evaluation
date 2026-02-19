
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    let v3 = v1 >> v1;
FuzzerInjectionPoint(5);
    v3--;
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);