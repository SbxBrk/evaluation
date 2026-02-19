
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity,-2.199112194880392e+307,0.506385851642433,772.5969055257431];
FuzzerInjectionPoint(2);
const v1 = [-2.2250738585072014e-308,Infinity,-919685.7410310679,-1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,2.220446049250313e-16,1.2613734708118268e+308];
FuzzerInjectionPoint(3);
class C2 {

    n(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        a5.toLocaleString().replace(v0);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v10 = new C2();
FuzzerInjectionPoint(9);
v10.n(C2, v1);