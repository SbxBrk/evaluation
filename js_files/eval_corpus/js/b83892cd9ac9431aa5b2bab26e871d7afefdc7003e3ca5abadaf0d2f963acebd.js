
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(2);
const v1 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(3);
v1[3] = v1;
FuzzerInjectionPoint(4);
const v5 = new Int32Array(v1.flat(v1.unshift(v0)));
FuzzerInjectionPoint(5);
v5.sort();
FuzzerInjectionPoint(6);