
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = ~a3;
FuzzerInjectionPoint(3);
    const v6 = arguments.constructor;
FuzzerInjectionPoint(4);
    arguments.toString = v6;
FuzzerInjectionPoint(5);
    arguments[v4] = 971;
FuzzerInjectionPoint(6);
    return v6.seal(arguments);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2(3868);
FuzzerInjectionPoint(10);