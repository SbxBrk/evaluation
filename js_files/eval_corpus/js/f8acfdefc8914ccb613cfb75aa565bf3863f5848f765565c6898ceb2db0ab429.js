
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-Infinity,Infinity,1000.0,-106737.76006306324,-629746.7185840318,1000.0,1.0,Infinity,NaN,-5.0];
FuzzerInjectionPoint(2);
v3[10] = "57892";
FuzzerInjectionPoint(3);
const v4 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(4);
v4[213] = 4;
FuzzerInjectionPoint(5);
v4[163] = v3;
FuzzerInjectionPoint(6);
v4[217] = v4;
FuzzerInjectionPoint(7);
const v7 = new Int8Array(v4.flat(v3.unshift(v3)));
FuzzerInjectionPoint(8);
v7.sort();
FuzzerInjectionPoint(9);