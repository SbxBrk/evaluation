
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v1, "length", { enumerable: true, value: 4096 });
FuzzerInjectionPoint(3);
const v3 = new Int8Array(v1);
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Symbol[Symbol.species] = f6;
FuzzerInjectionPoint(8);
const v10 = new Float32Array(11);
FuzzerInjectionPoint(9);
v10[10] = v10;
FuzzerInjectionPoint(10);
v10.constructor = Symbol;
FuzzerInjectionPoint(11);
v10.slice();
FuzzerInjectionPoint(12);