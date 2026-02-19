
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v3 = [-Infinity,Infinity,1000.0,-106737.76006306324,-629746.7185840318,1000.0,1.0,Infinity,NaN,-5.0];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return -2147483647;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(7);
v5[2] = v5;
FuzzerInjectionPoint(8);
const v6 = [v3,v5,v2];
FuzzerInjectionPoint(9);
v6[5] = f4;
FuzzerInjectionPoint(10);
v6[217] = v6;
FuzzerInjectionPoint(11);
v6.unshift(v5, 4, -2147483647, -2147483647);
FuzzerInjectionPoint(12);
let v8 = v3.unshift(v3);
FuzzerInjectionPoint(13);
v8++;
FuzzerInjectionPoint(14);
const v12 = new Int32Array(v6.flat(v8));
FuzzerInjectionPoint(15);
v12.sort();
FuzzerInjectionPoint(16);