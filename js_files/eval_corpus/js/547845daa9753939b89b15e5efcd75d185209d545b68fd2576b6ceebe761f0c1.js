
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(8);
FuzzerInjectionPoint(2);
const v3 = [41008,268435441,65516,-4096,65535,0];
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4[Symbol.species] = f6;
FuzzerInjectionPoint(10);
v3.constructor = f4;
FuzzerInjectionPoint(11);
const v11 = v3.flat();
FuzzerInjectionPoint(12);
const v17 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(13);
const v18 = new Float32Array(v17);
FuzzerInjectionPoint(14);
v18.set(v11);
FuzzerInjectionPoint(15);