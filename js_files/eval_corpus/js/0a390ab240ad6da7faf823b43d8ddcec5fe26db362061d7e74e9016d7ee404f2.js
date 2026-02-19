
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(3);
v1[7] = v1;
FuzzerInjectionPoint(4);
const v2 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(5);
const v3 = [v1,v2,v0];
FuzzerInjectionPoint(6);
const v7 = new Int32Array(v3.flat(v3.unshift(v0, v1, v2, v1)));
FuzzerInjectionPoint(7);
v7.sort();
FuzzerInjectionPoint(8);