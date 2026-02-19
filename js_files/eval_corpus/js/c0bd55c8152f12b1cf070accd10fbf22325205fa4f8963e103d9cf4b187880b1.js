
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(2);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v2.length >>= -3.0;
FuzzerInjectionPoint(5);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(6);
    v6.freeze(v2);
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v3.valueOf = f4;
FuzzerInjectionPoint(10);
v2.indexOf(4096, v3);
FuzzerInjectionPoint(11);