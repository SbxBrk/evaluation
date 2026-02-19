
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    Object.defineProperty(a1, 0, { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(f0, 0, { enumerable: true, get: f2 });
FuzzerInjectionPoint(9);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(10);