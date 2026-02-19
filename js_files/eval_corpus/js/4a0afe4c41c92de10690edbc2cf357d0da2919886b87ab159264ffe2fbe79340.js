
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(3);
const v2 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(4);
v2[2] = v2;
FuzzerInjectionPoint(5);
const v3 = [v1,v2,v0];
FuzzerInjectionPoint(6);
v3[3] = v3;
FuzzerInjectionPoint(7);
v3.unshift(v2);
FuzzerInjectionPoint(8);
let v5 = v3.unshift(v1);
FuzzerInjectionPoint(9);
v5++;
FuzzerInjectionPoint(10);
v5++;
FuzzerInjectionPoint(11);
const v8 = v3.flat(v5);
FuzzerInjectionPoint(12);
v8[390] = v8;
FuzzerInjectionPoint(13);
const v10 = new Int32Array(v8);
FuzzerInjectionPoint(14);
v10.sort();
FuzzerInjectionPoint(15);