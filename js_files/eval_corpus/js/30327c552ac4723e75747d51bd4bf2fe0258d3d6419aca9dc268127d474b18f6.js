
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v8 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    return 1024;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v8[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(7);
v8[253] = v8;
FuzzerInjectionPoint(8);
function f14() {
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = new Float32Array(v7);
FuzzerInjectionPoint(12);
function f16() {
FuzzerInjectionPoint(13);
    return f14;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f16, Symbol.species, { enumerable: true, value: f14 });
FuzzerInjectionPoint(16);
Object.defineProperty(v15, "constructor", { enumerable: true, value: f16 });
FuzzerInjectionPoint(17);
v15.slice();
FuzzerInjectionPoint(18);