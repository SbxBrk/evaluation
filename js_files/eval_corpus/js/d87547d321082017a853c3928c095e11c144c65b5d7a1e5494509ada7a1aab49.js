
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Float16Array;
FuzzerInjectionPoint(2);
const v4 = new Float32Array(11);
FuzzerInjectionPoint(3);
v4[5] = v4;
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return this;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: v3 });
FuzzerInjectionPoint(8);
v4.constructor = f6;
FuzzerInjectionPoint(9);
v4.slice();
FuzzerInjectionPoint(10);