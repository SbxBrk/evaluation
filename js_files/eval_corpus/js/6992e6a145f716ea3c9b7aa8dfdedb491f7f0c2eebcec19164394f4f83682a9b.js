
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(16);
FuzzerInjectionPoint(2);
const v5 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    v2.length >>= -3.0;
FuzzerInjectionPoint(5);
    return ({}).constructor.freeze(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v5.valueOf = f6;
FuzzerInjectionPoint(8);
v2.includes(4096, v5);
FuzzerInjectionPoint(9);