
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v2 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(4);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    v2.length >>= v0;
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v3.valueOf = f4;
FuzzerInjectionPoint(10);
v2.fill(v0, v3);
FuzzerInjectionPoint(11);