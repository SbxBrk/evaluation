
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = [2.2250738585072014e-308,972691.3391922934,5.0,7.581394838801128,-2.220446049250313e-16,Infinity,1.7976931348623157e+308,359176.5661257396,-1000.0];
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a6.toLocaleString();
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        const t9 = this.e(65536, v3);
FuzzerInjectionPoint(11);
        t9(v0, v0);
FuzzerInjectionPoint(12);
    }

    e = f4;

}
FuzzerInjectionPoint(15);
new C8(C8, f4);