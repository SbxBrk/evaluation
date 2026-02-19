
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Array.fromAsync(Array, Float64Array).then(Uint8Array, Array);
FuzzerInjectionPoint(2);
const v10 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(3);
const v11 = new Float64Array(v10);
FuzzerInjectionPoint(4);
function f12(a13, a14) {
FuzzerInjectionPoint(5);
    return f12;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f15(a16) {
FuzzerInjectionPoint(8);
    const v21 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(9);
    const v23 = new Int8Array(v21);
FuzzerInjectionPoint(10);
    return v23;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f12[Symbol.species] = f15;
FuzzerInjectionPoint(13);
v11.constructor = f12;
FuzzerInjectionPoint(14);
v11.slice(v4, 256);
FuzzerInjectionPoint(15);