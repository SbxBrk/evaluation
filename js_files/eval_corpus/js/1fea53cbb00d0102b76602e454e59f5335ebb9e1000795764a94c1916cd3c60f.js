
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
v2[8] = 2096;
FuzzerInjectionPoint(3);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    v2.length >>= 12;
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.valueOf = f4;
FuzzerInjectionPoint(9);
v2.includes(-16887n, v3);
FuzzerInjectionPoint(10);