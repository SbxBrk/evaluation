
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(4008, { maxByteLength: 1684272087 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
        return v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8[Symbol.species] = f8;
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f12(a13) {
FuzzerInjectionPoint(11);
    return f12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v6, "constructor", { enumerable: true, get: f7, set: f12 });
FuzzerInjectionPoint(14);
v6.slice();
FuzzerInjectionPoint(15);