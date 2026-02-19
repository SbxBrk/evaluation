
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v8 = { ...a7, e: a6 };
FuzzerInjectionPoint(3);
    Object.defineProperty(v8, -1, { configurable: true, enumerable: true, value: a4 });
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(128, -1.6249464953339593e+308, 130127.97999974713, f3(128, 130127.97999974713, 128));
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);