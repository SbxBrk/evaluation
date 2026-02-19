
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(505);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(256, { maxByteLength: 3520 });
FuzzerInjectionPoint(3);
const v9 = new Float64Array(v7);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f10, Symbol.species, { writable: true, configurable: true, value: f10 });
FuzzerInjectionPoint(8);
v9.constructor = f10;
FuzzerInjectionPoint(9);
v9.slice();
FuzzerInjectionPoint(10);