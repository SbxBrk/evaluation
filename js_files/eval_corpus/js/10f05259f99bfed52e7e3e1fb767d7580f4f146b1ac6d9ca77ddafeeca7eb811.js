
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v3 = v2.reverse();
FuzzerInjectionPoint(3);
v3[3] = v3;
FuzzerInjectionPoint(4);
const v4 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(5);
v4[2] = v4;
FuzzerInjectionPoint(6);
const v5 = [BigUint64Array,v4,v2];
FuzzerInjectionPoint(7);
const v7 = v5.flat(v5.unshift(BigUint64Array, v5, Int16Array, Int16Array));
FuzzerInjectionPoint(8);
v7[67] = v7;
FuzzerInjectionPoint(9);
const v8 = new Int16Array(v7);
FuzzerInjectionPoint(10);
v8.sort();
FuzzerInjectionPoint(11);