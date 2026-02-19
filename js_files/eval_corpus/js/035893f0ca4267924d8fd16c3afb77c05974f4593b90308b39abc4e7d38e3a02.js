
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    function f9(a10, a11) {
FuzzerInjectionPoint(5);
        return 4294967296;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v7, Symbol.toPrimitive, { enumerable: true, get: f8 });
FuzzerInjectionPoint(10);
v7[17] = v7;
FuzzerInjectionPoint(11);
const v18 = new SharedArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(12);
const v19 = new Uint8Array(v18);
FuzzerInjectionPoint(13);
v19.set(v7);
FuzzerInjectionPoint(14);