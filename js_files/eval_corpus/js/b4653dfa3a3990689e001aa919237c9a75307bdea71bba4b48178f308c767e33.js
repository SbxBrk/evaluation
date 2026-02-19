
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
[268435439,1168492031,-4294967295,-2147483647,127,-9223372036854775808];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    gc({});
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);