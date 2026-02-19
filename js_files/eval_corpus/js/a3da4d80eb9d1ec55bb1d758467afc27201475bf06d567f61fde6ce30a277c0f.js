
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.cos(-8.667501055480269);
FuzzerInjectionPoint(3);
    const v8 = {};
FuzzerInjectionPoint(4);
    let v9;
FuzzerInjectionPoint(5);
    try { v9 = v8.undefined(undefined, v7); } catch (e) {}
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);