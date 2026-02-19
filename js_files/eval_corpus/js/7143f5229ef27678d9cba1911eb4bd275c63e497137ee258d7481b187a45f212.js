
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = 128;
FuzzerInjectionPoint(3);
    t1(128, 128, f2, Uint8Array);
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8Array, 0, { configurable: true, get: f2, set: f4 });
FuzzerInjectionPoint(10);
try { Uint8Array.from(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(11);