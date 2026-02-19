
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(1);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(21, { maxByteLength: 237 });
FuzzerInjectionPoint(3);
const v9 = new Float32Array(v7);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return 1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f10[Symbol.species] = f11;
FuzzerInjectionPoint(11);
v3.constructor = f10;
FuzzerInjectionPoint(12);
v3.slice();
FuzzerInjectionPoint(13);