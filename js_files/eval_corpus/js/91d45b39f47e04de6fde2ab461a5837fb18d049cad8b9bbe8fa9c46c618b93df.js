
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
let v2 = 65537;
FuzzerInjectionPoint(3);
const v3 = v2++;
FuzzerInjectionPoint(4);
const v4 = [-1000000.0,-951.1645730258347,-28554.766492937575,1.6800658437163172,2.2250738585072014e-308,-1.7976931348623157e+308,Infinity,707.6786161230823,Infinity];
FuzzerInjectionPoint(5);
let v5;
FuzzerInjectionPoint(6);
try { v5 = (512).findIndex(v3, v3, v4, 512, v1); } catch (e) {}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    ({}).constructor.freeze(v4);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(11);
v13.toString = f6;
FuzzerInjectionPoint(12);
function f14() {
FuzzerInjectionPoint(13);
    v4.length >>= v2;
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f14();
FuzzerInjectionPoint(17);
v13.valueOf = f14;
FuzzerInjectionPoint(18);
v4.includes(v5, v13);
FuzzerInjectionPoint(19);