
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v4 = [WeakSet];
FuzzerInjectionPoint(4);
        const v5 = { __proto__: v4 };
FuzzerInjectionPoint(5);
        v4.pop();
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v7 = f1(f1);
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    f1(v7);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);