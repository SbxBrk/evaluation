
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float32Array([-16,256,-3,2147483649,-11,-32934,-5,536870889,-39879]);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v9 = new Int8Array(v8);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f10 });
FuzzerInjectionPoint(8);
v4.constructor = f10;
FuzzerInjectionPoint(9);
v4.slice();
FuzzerInjectionPoint(10);