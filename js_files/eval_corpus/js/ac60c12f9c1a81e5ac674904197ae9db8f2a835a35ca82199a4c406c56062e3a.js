
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return { d: a4 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f2(f2, 0.0);
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    const v11 = { ...v6, d: a10 };
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7(0.0, v6, Infinity);
FuzzerInjectionPoint(10);
f7(f7(), 0.0, v6);
FuzzerInjectionPoint(11);