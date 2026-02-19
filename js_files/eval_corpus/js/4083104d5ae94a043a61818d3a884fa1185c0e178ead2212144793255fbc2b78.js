
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,955.5218140431625];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(4058, { maxByteLength: 4058 });
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Float32Array(v0);
FuzzerInjectionPoint(8);
v10[1] = v10;
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(13);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(14);
v10.slice();
FuzzerInjectionPoint(15);