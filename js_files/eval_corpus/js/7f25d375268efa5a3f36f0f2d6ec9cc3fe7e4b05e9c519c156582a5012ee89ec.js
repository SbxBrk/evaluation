
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4032);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(10, { maxByteLength: 4294967296 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v7);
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