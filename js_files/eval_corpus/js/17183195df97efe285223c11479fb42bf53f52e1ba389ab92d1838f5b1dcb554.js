
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return "9007199254740990";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(7);
v7[8] = v7;
FuzzerInjectionPoint(8);
const v12 = new Uint16Array(v6);
FuzzerInjectionPoint(9);
v12.set(v7);
FuzzerInjectionPoint(10);