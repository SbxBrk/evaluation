
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(2);
v1[256] >>= 1;
FuzzerInjectionPoint(3);
const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    v1.length >>= 12;
FuzzerInjectionPoint(6);
    return 1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.valueOf = f4;
FuzzerInjectionPoint(9);
v1.includes(-16887n, v3);
FuzzerInjectionPoint(10);