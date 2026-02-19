
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = new Float64Array(512);
FuzzerInjectionPoint(3);
    for (const v7 in v4) {
FuzzerInjectionPoint(4);
        Array(1820);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        arguments[14] = v9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return 1820;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);