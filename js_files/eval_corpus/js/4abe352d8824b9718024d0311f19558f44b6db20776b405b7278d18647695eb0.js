
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1000n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(SharedArrayBuffer, 0, { configurable: true, enumerable: true, get: f2, set: f3 });
FuzzerInjectionPoint(8);
const v8 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(9);
const v10 = new BigUint64Array(v8);
FuzzerInjectionPoint(10);
v10.set(SharedArrayBuffer);
FuzzerInjectionPoint(11);