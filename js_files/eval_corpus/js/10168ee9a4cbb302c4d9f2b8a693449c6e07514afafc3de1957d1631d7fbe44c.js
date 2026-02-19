
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = [-6.246756297401466,2.561590452158951,0.06911835831071511,1000000000.0,4.0,-1.6113293482737419,1000000000000.0,5.472667893394194,0.28784200678824945];
FuzzerInjectionPoint(7);
v3[2] = v3;
FuzzerInjectionPoint(8);
const v4 = [v1,v3,v0];
FuzzerInjectionPoint(9);
v4[5] = f2;
FuzzerInjectionPoint(10);
v4[3] = v4;
FuzzerInjectionPoint(11);
v4.unshift(v3);
FuzzerInjectionPoint(12);
let v6 = v1.unshift(v1);
FuzzerInjectionPoint(13);
v6++;
FuzzerInjectionPoint(14);
const v10 = new Int32Array(v4.flat(v6));
FuzzerInjectionPoint(15);
v10.sort();
FuzzerInjectionPoint(16);