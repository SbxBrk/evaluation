
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
const v2 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    v1.length >>= 257;
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.valueOf = f3;
FuzzerInjectionPoint(9);
v1.includes(-16887n, v2);
FuzzerInjectionPoint(10);