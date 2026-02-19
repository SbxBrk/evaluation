
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1];
FuzzerInjectionPoint(2);
v3[3] = Uint8Array;
FuzzerInjectionPoint(3);
const v4 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    v3.length >>= -3.0;
FuzzerInjectionPoint(6);
    const v6 = {};
FuzzerInjectionPoint(7);
    v6.constructor.freeze(v3);
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v4.valueOf = f5;
FuzzerInjectionPoint(11);
v3.indexOf(4096, v4);
FuzzerInjectionPoint(12);