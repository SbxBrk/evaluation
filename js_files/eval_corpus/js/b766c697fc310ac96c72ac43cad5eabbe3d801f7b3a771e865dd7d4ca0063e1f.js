
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(1000);
FuzzerInjectionPoint(2);
Math.max();
FuzzerInjectionPoint(3);
const v8 = new Uint32Array(3127);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
[BigInt64Array,f10,...BigInt64Array] = f10();
FuzzerInjectionPoint(8);
const v12 = { ...v2, e: 1000, h: Uint8ClampedArray };
FuzzerInjectionPoint(9);