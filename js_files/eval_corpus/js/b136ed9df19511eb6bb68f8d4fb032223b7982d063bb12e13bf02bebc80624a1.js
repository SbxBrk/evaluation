
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Float16Array;
FuzzerInjectionPoint(2);
const v4 = new Int16Array(11);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return f6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: v3 });
FuzzerInjectionPoint(7);
v4.constructor = f6;
FuzzerInjectionPoint(8);
v4.slice(v3, 11);
FuzzerInjectionPoint(9);