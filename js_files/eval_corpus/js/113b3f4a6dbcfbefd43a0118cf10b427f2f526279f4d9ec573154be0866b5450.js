
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
const v2 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    v1.length >>= 12;
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2.valueOf = f3;
FuzzerInjectionPoint(8);
v1.includes(-16887n, v2);
FuzzerInjectionPoint(9);