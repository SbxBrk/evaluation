
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v2++;
FuzzerInjectionPoint(4);
    const v7 = Math.max(v2 >>> v2, -false);
FuzzerInjectionPoint(5);
    const v8 = v7 % v7;
FuzzerInjectionPoint(6);
    v8 - v8;
FuzzerInjectionPoint(7);
    return v7;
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