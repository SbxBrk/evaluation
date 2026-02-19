
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(102);
FuzzerInjectionPoint(2);
const v4 = new Float32Array(Float32Array);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5[Symbol.species] = f5;
FuzzerInjectionPoint(7);
Object.defineProperty(v4, "constructor", { enumerable: true, value: f5 });
FuzzerInjectionPoint(8);
v4.slice();
FuzzerInjectionPoint(9);