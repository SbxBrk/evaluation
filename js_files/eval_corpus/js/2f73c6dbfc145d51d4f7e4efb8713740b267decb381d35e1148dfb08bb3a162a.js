
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    function f9(a10, a11) {
FuzzerInjectionPoint(5);
        return -4294967295;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v7, Symbol.toPrimitive, { enumerable: true, get: f8 });
FuzzerInjectionPoint(10);
v7[1] = v7;
FuzzerInjectionPoint(11);
new Uint32Array(v7);
FuzzerInjectionPoint(12);