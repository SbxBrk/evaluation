
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(64);
FuzzerInjectionPoint(2);
const v3 = [-2.2250738585072014e-308,Infinity,-919685.7410310679,-1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,2.220446049250313e-16,1.2613734708118268e+308];
FuzzerInjectionPoint(3);
class C4 {

    n(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
        a7.toLocaleString().indexOf(v2);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v12 = new C4();
FuzzerInjectionPoint(9);
v12.n(C4, v3);