
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,Infinity,-919685.7410310679,-1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,2.220446049250313e-16,1.2613734708118268e+308];
FuzzerInjectionPoint(2);
class C1 {

    n(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        new Date(a4.toLocaleString());
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v10 = new C1();
FuzzerInjectionPoint(8);
v10.n(C1, v0);