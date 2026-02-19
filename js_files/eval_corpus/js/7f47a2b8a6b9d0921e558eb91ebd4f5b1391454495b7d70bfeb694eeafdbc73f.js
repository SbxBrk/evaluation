
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "object";
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(4);
const v4 = [437076612,-9223372036854775808,10000,10,1,9,64,-1682189678,0,-16];
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    v3.length >>= 65537;
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.valueOf = f5;
FuzzerInjectionPoint(10);
v3.includes(v0, v4);
FuzzerInjectionPoint(11);