
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2353, { maxByteLength: 2353 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return ArrayBuffer;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9) {
FuzzerInjectionPoint(7);
    new Uint32Array(v6);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(10);
("forEach").codePointAt(f7);
FuzzerInjectionPoint(11);