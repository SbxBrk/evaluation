
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Float32Array, "toString", { writable: true, enumerable: true, value: Array });
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return Date;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f4();
FuzzerInjectionPoint(6);
try { v6.UTC(BigInt64Array, f4, Uint8Array, BigInt64Array, BigInt64Array, Float32Array); } catch (e) {}
FuzzerInjectionPoint(7);