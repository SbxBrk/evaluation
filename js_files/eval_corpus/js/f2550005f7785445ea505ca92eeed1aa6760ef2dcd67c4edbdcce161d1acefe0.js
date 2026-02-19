
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(3);
let v3;
FuzzerInjectionPoint(4);
try { v3 = v0.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
v2[256] >>= 1;
FuzzerInjectionPoint(6);
const v5 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    v2.length >>= 12;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v5.valueOf = f6;
FuzzerInjectionPoint(12);
v2.includes(v3, v5);
FuzzerInjectionPoint(13);