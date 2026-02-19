
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    let v6 = 268435440 / 268435440;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    return v0[-(-v6)];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1(f1, f1, v0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(f1, v0, v0);
FuzzerInjectionPoint(11);