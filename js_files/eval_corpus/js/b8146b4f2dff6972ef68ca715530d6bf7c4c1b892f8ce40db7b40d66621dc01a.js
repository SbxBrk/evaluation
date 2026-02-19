
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return -268435456n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(BigInt64Array, Symbol.toPrimitive, { writable: true, enumerable: true, value: f5 });
FuzzerInjectionPoint(6);
for (const v8 of v3) {
FuzzerInjectionPoint(7);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v14 = -BigInt64Array;
FuzzerInjectionPoint(11);
    v14 === v14;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);