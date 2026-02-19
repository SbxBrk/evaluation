
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
const v2 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    ({}).constructor.seal(v2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(7);
v10.toString = f3;
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    v2.length >>= 65537;
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v10.valueOf = f11;
FuzzerInjectionPoint(13);
v2.includes(f11, v10);
FuzzerInjectionPoint(14);