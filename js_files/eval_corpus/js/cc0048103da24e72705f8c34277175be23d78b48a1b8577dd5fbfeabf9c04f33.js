
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(7);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return "-4294967297";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.valueOf = f4;
FuzzerInjectionPoint(6);
v3[2] = v3;
FuzzerInjectionPoint(7);
const v8 = new Int8Array(v3);
FuzzerInjectionPoint(8);
const v12 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(9);
const v13 = new Int8Array(v12);
FuzzerInjectionPoint(10);
function f14() {
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(f14, Symbol.species, { enumerable: true, value: f14 });
FuzzerInjectionPoint(14);
v8.constructor = f14;
FuzzerInjectionPoint(15);
v8.slice().set(v3);
FuzzerInjectionPoint(16);