
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(2);
const v2 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    v0.length >>= 12;
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2.valueOf = f3;
FuzzerInjectionPoint(8);
v0.includes(-16887n, v2);
FuzzerInjectionPoint(9);