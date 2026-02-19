
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v3 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(3);
v3[2] = v3;
FuzzerInjectionPoint(4);
const v4 = [BigUint64Array,v3,v2];
FuzzerInjectionPoint(5);
let v5 = v4.unshift(BigUint64Array, v4, Int16Array, Int16Array);
FuzzerInjectionPoint(6);
v5--;
FuzzerInjectionPoint(7);
const v8 = new Int16Array(v4.flat(v5));
FuzzerInjectionPoint(8);
v8.sort();
FuzzerInjectionPoint(9);