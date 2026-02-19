
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0(f0, a3, a2);
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            return 1000n;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f9(a10) {
FuzzerInjectionPoint(9);
            return 1000n;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(SharedArrayBuffer, 0, { configurable: true, enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(12);
        const v14 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(13);
        const v16 = new BigUint64Array(v14);
FuzzerInjectionPoint(14);
        v16.set(SharedArrayBuffer);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);