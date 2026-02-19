
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(a2);
FuzzerInjectionPoint(3);
    v5[42] = a2;
FuzzerInjectionPoint(4);
    v5.includes(a3, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(5);
    return 4201 % a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0, f0());
FuzzerInjectionPoint(8);