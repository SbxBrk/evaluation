
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return Math.expm1(772473764);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v6, Symbol.toPrimitive, { value: f7 });
FuzzerInjectionPoint(7);
v6[1] = v6;
FuzzerInjectionPoint(8);
const v13 = new Float32Array(v4);
FuzzerInjectionPoint(9);
v13.slice();
FuzzerInjectionPoint(10);