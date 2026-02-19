
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(this, "onmessage", { writable: true, configurable: true, value: 7 });
FuzzerInjectionPoint(5);
Object.defineProperty(this, "onmessage", { configurable: true, set: f0 });
FuzzerInjectionPoint(6);