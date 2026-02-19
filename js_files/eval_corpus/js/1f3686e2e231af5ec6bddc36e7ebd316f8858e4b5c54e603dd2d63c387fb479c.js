
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(2841, { maxByteLength: 2841 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f10[Symbol.species] = f10;
FuzzerInjectionPoint(8);
v2.constructor = f10;
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);