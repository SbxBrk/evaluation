
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v5 = new Int16Array(5);
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2[Symbol.species] = f2;
FuzzerInjectionPoint(7);
Object.defineProperty(v1, "constructor", { enumerable: true, value: f2 });
FuzzerInjectionPoint(8);
v1.slice();
FuzzerInjectionPoint(9);