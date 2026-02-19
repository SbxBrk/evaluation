
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.2250738585072014e-308,972691.3391922934,5.0,7.581394838801128,-2.220446049250313e-16,Infinity,1.7976931348623157e+308,359176.5661257396,-1000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a4.toLocaleString(a3, 65536);
FuzzerInjectionPoint(4);
    v5.isWellFormed(v5);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        this.e(65536, v1);
FuzzerInjectionPoint(10);
    }

    e = f2;

}
FuzzerInjectionPoint(13);
new C7();