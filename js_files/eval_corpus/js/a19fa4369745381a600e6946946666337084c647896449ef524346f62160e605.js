
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
v2[2] = v2;
FuzzerInjectionPoint(3);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    v2.length >>= -3.0;
FuzzerInjectionPoint(6);
    return -3.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.valueOf = f4;
FuzzerInjectionPoint(9);
v2.indexOf(4096, v3);
FuzzerInjectionPoint(10);