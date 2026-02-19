
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(89);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return Int16Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    const v10 = new SharedArrayBuffer(1446, { maxByteLength: 1446 });
FuzzerInjectionPoint(7);
    const v12 = new Uint32Array(v10);
FuzzerInjectionPoint(8);
    return v12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3[Symbol.species] = f5;
FuzzerInjectionPoint(11);
v2.constructor = f3;
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);