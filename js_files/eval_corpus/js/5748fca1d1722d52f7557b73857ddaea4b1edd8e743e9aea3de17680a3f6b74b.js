
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(102);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(Float32Array);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f6[Symbol.species] = f6;
FuzzerInjectionPoint(7);
Object.defineProperty(v5, "constructor", { enumerable: true, value: f6 });
FuzzerInjectionPoint(8);
v5.slice();
FuzzerInjectionPoint(9);