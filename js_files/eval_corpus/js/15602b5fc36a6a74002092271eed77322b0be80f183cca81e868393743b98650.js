
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return SharedArrayBuffer;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f10(a11, a12) {
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7[Symbol.species] = f10;
FuzzerInjectionPoint(10);
v6.constructor = f7;
FuzzerInjectionPoint(11);
v6.slice();
FuzzerInjectionPoint(12);