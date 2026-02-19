
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(3);
        const v13 = { ...a12, e: a11 };
FuzzerInjectionPoint(4);
        Object.defineProperty(v13, -1, { configurable: true, enumerable: true, value: a9 });
FuzzerInjectionPoint(5);
        return v13;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8(128, -1.6249464953339593e+308, 130127.97999974713, f8(128, 130127.97999974713, a4));
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = f1(f1, f1, Uint32Array);
FuzzerInjectionPoint(11);
f1(v16, v16, v16);
FuzzerInjectionPoint(12);