
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v5 = [0.08744074730537432,1.7976931348623157e+308,-4.0,-4.9042441963048855,0.0];
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v4);
FuzzerInjectionPoint(4);
v7.set(v5);
FuzzerInjectionPoint(5);
const v9 = new Float32Array(v4);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return f10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f10[Symbol.species] = f11;
FuzzerInjectionPoint(13);
v9.constructor = f10;
FuzzerInjectionPoint(14);
v9.slice();
FuzzerInjectionPoint(15);