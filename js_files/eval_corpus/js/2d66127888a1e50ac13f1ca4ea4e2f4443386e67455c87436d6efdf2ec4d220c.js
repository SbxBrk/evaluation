
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,Infinity,1000.0,-106737.76006306324,-629746.7185840318,1000.0,1.0,Infinity,NaN,-5.0];
FuzzerInjectionPoint(2);
const v2 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(3);
v2[217] = v2;
FuzzerInjectionPoint(4);
const v5 = new Int8Array(v2.flat(v1.unshift(v1)));
FuzzerInjectionPoint(5);
v5.sort();
FuzzerInjectionPoint(6);