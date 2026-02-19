
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(473);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f3, Symbol.species, { enumerable: true, value: f3 });
FuzzerInjectionPoint(6);
v2.constructor = f3;
FuzzerInjectionPoint(7);
v2.slice();
FuzzerInjectionPoint(8);