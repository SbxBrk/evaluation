
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = (13183).m(); } catch (e) {}
FuzzerInjectionPoint(4);
const v3 = v0.toLocaleString();
FuzzerInjectionPoint(5);
const v6 = new Int16Array(16);
FuzzerInjectionPoint(6);
const v8 = { 268435439: v3, 10000: 352585565 };
FuzzerInjectionPoint(7);
v8[1864] = v2;
FuzzerInjectionPoint(8);
v8[5] = v6;
FuzzerInjectionPoint(9);
d8.serializer.serialize(v8);
FuzzerInjectionPoint(10);