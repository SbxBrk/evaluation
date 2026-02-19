
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        Math.asin(Math);
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
        [-1000.0,0.7450776787292706,2.2250738585072014e-308,-1000.0,-117.61858385497612,-46844.24190719484,1.5586213738445479e+308,-4.208198633761642];
FuzzerInjectionPoint(7);
        Proxy();
FuzzerInjectionPoint(8);
    } finally {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(15);
        this.e();
FuzzerInjectionPoint(16);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(17);
            Math[v0 + v17] = v17;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
    }

    e = f1;

}
FuzzerInjectionPoint(23);
const v19 = new C11(C11, v0);
FuzzerInjectionPoint(24);
v19.e();