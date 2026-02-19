
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    Object.defineProperty(a5, Symbol.asyncIterator, { writable: true, enumerable: true, value: "ignoreCase" });
FuzzerInjectionPoint(3);
    Array.fromAsync(a5).then(Uint8Array, Array);
FuzzerInjectionPoint(4);
    return Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2, Uint8Array, f2);
FuzzerInjectionPoint(7);