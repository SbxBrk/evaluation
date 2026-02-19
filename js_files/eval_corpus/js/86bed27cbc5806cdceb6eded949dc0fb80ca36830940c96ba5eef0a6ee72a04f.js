
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(16, { maxByteLength: 164 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        return 1000000000000.0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v7, "toString", { configurable: true, enumerable: true, get: f8 });
FuzzerInjectionPoint(10);
v7[0] = v7;
FuzzerInjectionPoint(11);
new Int8Array(v7);
FuzzerInjectionPoint(12);