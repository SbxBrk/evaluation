
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(122);
FuzzerInjectionPoint(2);
const v9 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(3);
const v10 = new Float32Array(v9);
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    return "9007199254740990";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(8);
v10[8] = v10;
FuzzerInjectionPoint(9);
v2.set(v10);
FuzzerInjectionPoint(10);