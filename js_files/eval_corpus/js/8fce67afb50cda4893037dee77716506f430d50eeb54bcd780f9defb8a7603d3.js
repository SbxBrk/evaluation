
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        arguments[0] = arguments;
FuzzerInjectionPoint(7);
        delete arguments[v4];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = { __proto__: a2, 4096: f0 };
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1, f0);
FuzzerInjectionPoint(13);
f1(f0);
FuzzerInjectionPoint(14);