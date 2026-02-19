
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(2766, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(3);
function f10() {
FuzzerInjectionPoint(4);
    return constructor;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = new Float64Array(Float32Array);
FuzzerInjectionPoint(7);
constructor = v9;
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    return Uint16Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f10 });
FuzzerInjectionPoint(12);
Object.defineProperty(v11, "constructor", { enumerable: true, value: f13 });
FuzzerInjectionPoint(13);
v11.slice();
FuzzerInjectionPoint(14);