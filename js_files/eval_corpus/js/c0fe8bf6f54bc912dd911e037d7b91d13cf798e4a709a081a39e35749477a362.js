
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(3);
    const v4 = -650362828 / v2++;
FuzzerInjectionPoint(4);
    const v5 = -v2;
FuzzerInjectionPoint(5);
    const v6 = v5 - v4;
FuzzerInjectionPoint(6);
    [v6,v5];
FuzzerInjectionPoint(7);
    return v6;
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