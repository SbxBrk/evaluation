
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    Array(239, 239).includes(a3, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(3);
    return 4201 % a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0, f0());
FuzzerInjectionPoint(6);