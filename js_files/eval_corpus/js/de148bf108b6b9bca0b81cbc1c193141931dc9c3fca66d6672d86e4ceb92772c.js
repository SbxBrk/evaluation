
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 2086;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(5);
const v9 = new Float64Array(v8);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f11(a12) {
FuzzerInjectionPoint(10);
    return a12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v9, "toString", { enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(13);
v9[12] = v9;
FuzzerInjectionPoint(14);
const v16 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(15);
const v17 = new Uint8ClampedArray(v16);
FuzzerInjectionPoint(16);
v17.set(v9);
FuzzerInjectionPoint(17);