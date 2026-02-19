
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [a1,a1];
FuzzerInjectionPoint(3);
    const v3 = { __proto__: v2 };
FuzzerInjectionPoint(4);
    v2.pop();
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Math.constructor = f0();
FuzzerInjectionPoint(8);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
    const v11 = Math.constructor;
FuzzerInjectionPoint(10);
    v11(f7);
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7(f7, f0, Math);
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);