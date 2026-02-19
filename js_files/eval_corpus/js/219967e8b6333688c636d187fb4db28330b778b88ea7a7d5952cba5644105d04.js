
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v5);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return f9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f9[Symbol.species] = f10;
FuzzerInjectionPoint(11);
v8.constructor = f9;
FuzzerInjectionPoint(12);
v8.slice();
FuzzerInjectionPoint(13);