
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(1251);
FuzzerInjectionPoint(2);
const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v10 = new Float64Array(v9);
FuzzerInjectionPoint(4);
v10[57] = 65537;
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f11[Symbol.species] = f11;
FuzzerInjectionPoint(9);
v10.constructor = f11;
FuzzerInjectionPoint(10);
v10.slice();
FuzzerInjectionPoint(11);