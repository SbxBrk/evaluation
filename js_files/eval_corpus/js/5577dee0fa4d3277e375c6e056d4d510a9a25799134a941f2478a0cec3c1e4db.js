
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array.isArray(Array);
FuzzerInjectionPoint(2);
const v6 = this.Intl.Locale;
FuzzerInjectionPoint(3);
v6.firstDayOfWeek = 938;
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v6, "collation", { get: f7 });
FuzzerInjectionPoint(8);
const v8 = new v6("object", v6);
FuzzerInjectionPoint(9);
const v9 = [2.2250738585072014e-308,972691.3391922934,5.0,7.581394838801128,-2.220446049250313e-16,Infinity,1.7976931348623157e+308,359176.5661257396,-1000.0];
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    a12.toLocaleString(a11);
FuzzerInjectionPoint(12);
    return Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(16);
        this.e(v8, v9);
FuzzerInjectionPoint(17);
    }

    e = f10;

}
FuzzerInjectionPoint(20);
new C14(v2, "object");