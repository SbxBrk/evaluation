
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9, a10) {
FuzzerInjectionPoint(5);
        return 2649272740;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v6, Symbol.toPrimitive, { get: f7 });
FuzzerInjectionPoint(10);
v6[8] = v6;
FuzzerInjectionPoint(11);