
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return 4294967295;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v6, Symbol.toPrimitive, { writable: true, configurable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(7);
v6[2] = v6;
FuzzerInjectionPoint(8);
const v14 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(9);
const v16 = new Int8Array(v14);
FuzzerInjectionPoint(10);
v16.set(v6);
FuzzerInjectionPoint(11);