
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [1];
FuzzerInjectionPoint(2);
v4[3] = Uint8Array;
FuzzerInjectionPoint(3);
const v5 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    v4.length >>= -3.0;
FuzzerInjectionPoint(6);
    ({}).constructor.freeze(v4).concat(-4294967296);
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v5.valueOf = f6;
FuzzerInjectionPoint(10);
v4.indexOf(4096, v5);
FuzzerInjectionPoint(11);