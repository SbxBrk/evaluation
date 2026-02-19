
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8Array {

}
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(1024, { maxByteLength: 53235 });
FuzzerInjectionPoint(4);
const v9 = new Float64Array(v8);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new C1(Float32Array);
FuzzerInjectionPoint(9);
function f13() {
FuzzerInjectionPoint(10);
    return Uint8Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f10 });
FuzzerInjectionPoint(13);
Object.defineProperty(v11, "constructor", { enumerable: true, value: f13 });
FuzzerInjectionPoint(14);
v11.slice();