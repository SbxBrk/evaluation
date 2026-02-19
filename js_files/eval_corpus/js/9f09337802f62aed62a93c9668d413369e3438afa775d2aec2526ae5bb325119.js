
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(2);
function* f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v8 = yield 816583.1565113601;
FuzzerInjectionPoint(4);
    delete a7?.f;
FuzzerInjectionPoint(5);
    Object.defineProperty(v3, v8, { writable: true, enumerable: true, get: f4 });
FuzzerInjectionPoint(6);
    function f10(a11, a12) {
FuzzerInjectionPoint(7);
        return f10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    yield* Int8Array;
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f4();
FuzzerInjectionPoint(13);
f4(f4, v13, v13);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);