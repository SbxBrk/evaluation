
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = {};
FuzzerInjectionPoint(5);
const v3 = new Proxy(f0, v1);
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const v7 = { __proto__: v3, 5: f4 };
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(v1, f0);
FuzzerInjectionPoint(11);