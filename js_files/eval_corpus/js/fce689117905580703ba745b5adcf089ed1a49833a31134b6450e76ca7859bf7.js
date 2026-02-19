
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(this, "onmessage", { writable: true, configurable: true, value: 7 });
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
this.onmessage = f5;
FuzzerInjectionPoint(9);
Object.defineProperty(this, "onmessage", { configurable: true, set: f0 });
FuzzerInjectionPoint(10);