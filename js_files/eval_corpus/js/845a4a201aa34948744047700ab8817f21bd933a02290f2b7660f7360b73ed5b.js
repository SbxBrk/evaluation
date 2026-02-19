
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(2);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v2.length >>= 65537;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3.valueOf = f4;
FuzzerInjectionPoint(7);
v2.includes(1000000000.0, v3);
FuzzerInjectionPoint(8);