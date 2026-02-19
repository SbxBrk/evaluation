
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(3);
        const v12 = { ...a11, e: a10 };
FuzzerInjectionPoint(4);
        Object.defineProperty(v12, -1, { configurable: true, enumerable: true, value: a8 });
FuzzerInjectionPoint(5);
        return v12;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v14 = f7(128, -1.6249464953339593e+308, 130127.97999974713, f7(128, 130127.97999974713, 128));
FuzzerInjectionPoint(8);
    v14.e = v14;
FuzzerInjectionPoint(9);
    return f7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);