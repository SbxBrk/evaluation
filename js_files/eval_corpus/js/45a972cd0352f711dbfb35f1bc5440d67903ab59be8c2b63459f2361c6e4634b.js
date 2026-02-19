
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7[Symbol.species] = f8;
FuzzerInjectionPoint(10);
v6.constructor = f7;
FuzzerInjectionPoint(11);
v6.slice();
FuzzerInjectionPoint(12);