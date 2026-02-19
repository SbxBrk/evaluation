
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = { __proto__: a2, ...a2, [1000000000000.0]: f1, [a3]: a3 };
FuzzerInjectionPoint(3);
    return 1000000000000.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1, 1000000000000.0);
FuzzerInjectionPoint(6);