
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(5);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f10[Symbol.species] = f10;
FuzzerInjectionPoint(10);
v9.constructor = f10;
FuzzerInjectionPoint(11);
v9.filter(f1).slice();
FuzzerInjectionPoint(12);