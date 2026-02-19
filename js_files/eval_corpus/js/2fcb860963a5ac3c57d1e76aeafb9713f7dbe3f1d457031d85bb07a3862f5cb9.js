
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,-2.199112194880392e+307,0.506385851642433,772.5969055257431];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return 65535;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
const v3 = [-2.2250738585072014e-308,Infinity,-919685.7410310679,-1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,2.220446049250313e-16,1.2613734708118268e+308];
FuzzerInjectionPoint(7);
class C4 {

    n(a6, a7, a8, a9) {
FuzzerInjectionPoint(9);
        a7.toLocaleString().replace(v1);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v12 = new C4();
FuzzerInjectionPoint(13);
v12.n(C4, v3);