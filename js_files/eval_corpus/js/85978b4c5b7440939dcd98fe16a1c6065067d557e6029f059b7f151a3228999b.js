
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(2);
v0[7] = v0;
FuzzerInjectionPoint(3);
const v2 = [v0,[-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945]];
FuzzerInjectionPoint(4);
v2[4] = v2;
FuzzerInjectionPoint(5);
v2[3] = v2;
FuzzerInjectionPoint(6);
const v6 = new Int32Array(v2.flat(v2.unshift(v0)));
FuzzerInjectionPoint(7);
v6.sort();
FuzzerInjectionPoint(8);