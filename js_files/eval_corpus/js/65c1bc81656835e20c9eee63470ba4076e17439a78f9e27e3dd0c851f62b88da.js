
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    let v4 = v2 >>> v2;
FuzzerInjectionPoint(5);
    v4--;
FuzzerInjectionPoint(6);
    const v8 = Math.min(v4, -false);
FuzzerInjectionPoint(7);
    v8 >>> v8;
FuzzerInjectionPoint(8);
    return v4;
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