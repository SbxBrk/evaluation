
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(3);
    const v8 = new Int32Array(v6);
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(Symbol, Symbol.species, { enumerable: true, value: f1 });
FuzzerInjectionPoint(7);
const v12 = new Float32Array(11);
FuzzerInjectionPoint(8);
v12.constructor = Symbol;
FuzzerInjectionPoint(9);
v12.slice();
FuzzerInjectionPoint(10);