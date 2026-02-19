
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -663532.7850352083;
FuzzerInjectionPoint(3);
    const v2 = v1++;
FuzzerInjectionPoint(4);
    const v3 = {};
FuzzerInjectionPoint(5);
    [v2];
FuzzerInjectionPoint(6);
    v3.toLocaleString().codePointAt(v1);
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);