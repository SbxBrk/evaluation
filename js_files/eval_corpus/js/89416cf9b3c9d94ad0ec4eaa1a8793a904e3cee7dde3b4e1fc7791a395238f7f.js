
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Array.fromAsync(a4).then(Uint8Array, Array);
FuzzerInjectionPoint(3);
    return Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9(a10) {
FuzzerInjectionPoint(9);
    return Uint8Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f1, Symbol.iterator, { configurable: true, enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(12);
f1(f1, Uint8Array, f1);
FuzzerInjectionPoint(13);