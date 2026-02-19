
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(1014);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(3);
const v10 = new Uint16Array(v8);
FuzzerInjectionPoint(4);
function f11(a12, a13) {
FuzzerInjectionPoint(5);
    return a13;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f14(a15) {
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f11[Symbol.species] = f14;
FuzzerInjectionPoint(11);
v10.constructor = f11;
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);