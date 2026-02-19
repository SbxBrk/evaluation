
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array.fromAsync();
FuzzerInjectionPoint(2);
v2.then(Uint8Array, Array);
FuzzerInjectionPoint(3);
const v9 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(4);
const v11 = new Uint16Array(v9);
FuzzerInjectionPoint(5);
function f12(a13, a14) {
FuzzerInjectionPoint(6);
    return a13;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f15(a16) {
FuzzerInjectionPoint(9);
    const v18 = new Int8Array(256);
FuzzerInjectionPoint(10);
    return v18;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f12[Symbol.species] = f15;
FuzzerInjectionPoint(13);
v11.constructor = f12;
FuzzerInjectionPoint(14);
v11.slice(v2);
FuzzerInjectionPoint(15);