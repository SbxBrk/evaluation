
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
        Object.defineProperty(arguments, 0, { writable: true, enumerable: true, value: a2 });
FuzzerInjectionPoint(7);
        arguments[0] = arguments;
FuzzerInjectionPoint(8);
        delete arguments[v4];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v7 = { __proto__: a2, 4096: f0 };
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(f0, f1);
FuzzerInjectionPoint(14);
f1(f0);
FuzzerInjectionPoint(15);