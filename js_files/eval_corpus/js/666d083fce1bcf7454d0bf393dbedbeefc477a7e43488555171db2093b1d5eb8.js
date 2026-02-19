
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(16);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return f4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f4, Symbol.species, { enumerable: true, value: Int8Array });
FuzzerInjectionPoint(6);
v2.constructor = f4;
FuzzerInjectionPoint(7);
v2.slice();
FuzzerInjectionPoint(8);