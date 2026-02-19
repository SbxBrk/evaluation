
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(256);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakSet[Symbol.species] = f4;
FuzzerInjectionPoint(6);
let v10 = 21;
FuzzerInjectionPoint(7);
v10--;
FuzzerInjectionPoint(8);
const v12 = new SharedArrayBuffer(v10);
FuzzerInjectionPoint(9);
const v13 = new Uint32Array(v12);
FuzzerInjectionPoint(10);
v13.constructor = WeakSet;
FuzzerInjectionPoint(11);
v13.slice();
FuzzerInjectionPoint(12);