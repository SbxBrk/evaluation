
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = { f: a5, [a5]: -268435456n, [a4]: -1840275015 };
FuzzerInjectionPoint(3);
    v6[127] = v6;
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(-1840275015, 127);
FuzzerInjectionPoint(7);
f3(127, -1840275015);
FuzzerInjectionPoint(8);