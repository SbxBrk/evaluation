
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-Infinity,Infinity,1000.0,-106737.76006306324,-629746.7185840318,1000.0,1.0,Infinity,NaN,-5.0];
FuzzerInjectionPoint(2);
v2[10] = "57892";
FuzzerInjectionPoint(3);
const v3 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(4);
v3[163] = v2;
FuzzerInjectionPoint(5);
v3[217] = v3;
FuzzerInjectionPoint(6);
const v6 = new Int8Array(v3.flat(v2.unshift(v2)));
FuzzerInjectionPoint(7);
v6.sort();
FuzzerInjectionPoint(8);