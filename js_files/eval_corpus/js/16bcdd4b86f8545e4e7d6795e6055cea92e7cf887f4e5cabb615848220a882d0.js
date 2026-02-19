
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(2779);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v9 = new Float64Array(v8);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f10[Symbol.species] = f10;
FuzzerInjectionPoint(8);
v9.constructor = f10;
FuzzerInjectionPoint(9);
v9.slice();
FuzzerInjectionPoint(10);