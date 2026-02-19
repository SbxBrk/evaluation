
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Math.valueOf = f2;
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    a6.f = f5;
FuzzerInjectionPoint(7);
    const v7 = { __proto__: a6 };
FuzzerInjectionPoint(8);
    v7.f = "sin";
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(Math);
FuzzerInjectionPoint(12);