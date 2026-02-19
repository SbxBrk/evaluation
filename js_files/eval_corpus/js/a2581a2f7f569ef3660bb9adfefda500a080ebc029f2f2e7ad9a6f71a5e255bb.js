
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ([-4096,9,-1904627462,24564,593952333,-9223372036854775808,-372294104,-1,4294967296,960407763])[5];
FuzzerInjectionPoint(3);
    const v5 = Array(103);
FuzzerInjectionPoint(4);
    v5[103] = -0.0;
FuzzerInjectionPoint(5);
    v5.includes(v2);
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);