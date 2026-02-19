
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
const v3 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(3);
let v4;
FuzzerInjectionPoint(4);
try { v4 = (512).findIndex(65537, 512); } catch (e) {}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    ({}).constructor.seal(v3);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(9);
v12.toString = f5;
FuzzerInjectionPoint(10);
function f13() {
FuzzerInjectionPoint(11);
    v3.length >>= 65537;
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v12.valueOf = f13;
FuzzerInjectionPoint(15);
v3.includes(v4, v12);
FuzzerInjectionPoint(16);