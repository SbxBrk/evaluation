
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -650362828;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v3 = -663532.7850352083;
FuzzerInjectionPoint(4);
    v3++;
FuzzerInjectionPoint(5);
    const v5 = v1 / v1;
FuzzerInjectionPoint(6);
    const v7 = -v3 - v5;
FuzzerInjectionPoint(7);
    [v7];
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
v1 = 7;
FuzzerInjectionPoint(15);