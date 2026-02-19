
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 65537;
FuzzerInjectionPoint(2);
v0 /= 1251;
FuzzerInjectionPoint(3);
const v3 = new Uint8ClampedArray(1251);
FuzzerInjectionPoint(4);
const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(5);
const v10 = new Float64Array(v9);
FuzzerInjectionPoint(6);
v10[57] = v0;
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f11[Symbol.species] = f11;
FuzzerInjectionPoint(11);
v10.constructor = f11;
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);