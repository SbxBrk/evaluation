
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v2++;
FuzzerInjectionPoint(4);
    const v4 = v2 >>> v2;
FuzzerInjectionPoint(5);
    const v5 = -false;
FuzzerInjectionPoint(6);
    const v7 = Math.max(v4, v5, v5);
FuzzerInjectionPoint(7);
    v7 > v7;
FuzzerInjectionPoint(8);
    return false;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);