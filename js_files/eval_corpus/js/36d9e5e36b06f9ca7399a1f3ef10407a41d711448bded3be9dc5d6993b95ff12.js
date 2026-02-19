
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967295,4294967295,257];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
const v9 = new Float64Array(v0);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f10[Symbol.species] = f10;
FuzzerInjectionPoint(9);
v9.constructor = f10;
FuzzerInjectionPoint(10);
v9.slice();
FuzzerInjectionPoint(11);