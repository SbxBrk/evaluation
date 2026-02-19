
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return Date;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(JSON, "toJSON", { configurable: true, get: f6, set: f7 });
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify(JSON), f0);
FuzzerInjectionPoint(12);