
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(2);
const v4 = new Float64Array(11, 11, 11);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return f5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f5, Symbol.species, { enumerable: true, value: f6 });
FuzzerInjectionPoint(10);
v4.constructor = f5;
FuzzerInjectionPoint(11);
v2.__proto__ = v4;
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);