
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];
FuzzerInjectionPoint(2);
const v1 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(3);
v1[2] = v1;
FuzzerInjectionPoint(4);
let v2;
FuzzerInjectionPoint(5);
try { v2 = v0.findIndex(v0); } catch (e) {}
FuzzerInjectionPoint(6);
const v4 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    v1.length >>= 12;
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v4.valueOf = f5;
FuzzerInjectionPoint(12);
v1.includes(v2, v4);
FuzzerInjectionPoint(13);