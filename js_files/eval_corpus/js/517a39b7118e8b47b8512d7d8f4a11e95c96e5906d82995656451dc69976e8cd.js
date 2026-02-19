
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(2);
v2[2] = v2;
FuzzerInjectionPoint(3);
const v4 = new Uint16Array(v2.flat(127));
FuzzerInjectionPoint(4);
v4.sort();
FuzzerInjectionPoint(5);