
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v9 = new ArrayBuffer(3233, { maxByteLength: 3233 });
FuzzerInjectionPoint(3);
    const v11 = new Int16Array(v9);
FuzzerInjectionPoint(4);
    v11.slice(a3, a4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(Float64Array, "toString", { configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(7);
Uint8ClampedArray <= Float64Array;
FuzzerInjectionPoint(8);