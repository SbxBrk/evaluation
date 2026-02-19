
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = arguments.constructor;
FuzzerInjectionPoint(3);
    new Uint8Array(268435439);
FuzzerInjectionPoint(4);
    v4.seal(arguments);
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(3868);
FuzzerInjectionPoint(8);