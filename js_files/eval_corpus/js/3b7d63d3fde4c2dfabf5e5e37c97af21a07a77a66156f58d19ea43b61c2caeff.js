
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [a2];
FuzzerInjectionPoint(3);
    const v4 = { __proto__: v3 };
FuzzerInjectionPoint(4);
    v3.pop();
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f1(1102154993);
FuzzerInjectionPoint(8);
Math.constructor = f1();
FuzzerInjectionPoint(9);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
    const v13 = Math.constructor;
FuzzerInjectionPoint(11);
    v13(v13, 1102154993, f1);
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f9();
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(17);
f9(Math, f9, v15);
FuzzerInjectionPoint(18);