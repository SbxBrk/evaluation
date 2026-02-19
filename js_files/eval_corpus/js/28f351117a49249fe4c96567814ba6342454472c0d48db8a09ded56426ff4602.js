
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v7 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
    const v8 = new Int8Array(v7);
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
    return SharedArrayBuffer;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f10[Symbol.species] = f0;
FuzzerInjectionPoint(10);
const v17 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(11);
const v19 = new Float32Array(v17);
FuzzerInjectionPoint(12);
v19[0] = v19;
FuzzerInjectionPoint(13);
v19.constructor = f10;
FuzzerInjectionPoint(14);
v19.slice();
FuzzerInjectionPoint(15);