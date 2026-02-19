
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    return { ...a8, resizable: a7 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f4(128, -3.0, 130127.97999974713, f4(128, 130127.97999974713, 128, 2019299345));
FuzzerInjectionPoint(5);
f4();
FuzzerInjectionPoint(6);