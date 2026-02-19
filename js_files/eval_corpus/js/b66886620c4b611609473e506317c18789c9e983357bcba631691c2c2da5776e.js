
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(2);
const v1 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(3);
const v2 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(4);
const v3 = [v2,v1,v2];
FuzzerInjectionPoint(5);
const v5 = [[v1,v1,v3,v2,v3],v0];
FuzzerInjectionPoint(6);
new Int8Array(65535);
FuzzerInjectionPoint(7);
new Int8Array(257);
FuzzerInjectionPoint(8);
const v16 = new Uint32Array(16);
FuzzerInjectionPoint(9);
v16[2418] &&= 65535;
FuzzerInjectionPoint(10);
let v17;
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
const t0 = 257;
FuzzerInjectionPoint(13);
v17 = t0(129, 1409203643);
FuzzerInjectionPoint(14);
} catch (e) {}
FuzzerInjectionPoint(15);
class C18 {

    static [65535] = v16;

    128;

    [257];

    [v5] = v17;

}
FuzzerInjectionPoint(21);
new C18();
FuzzerInjectionPoint(22);
new C18();
FuzzerInjectionPoint(23);
new C18();