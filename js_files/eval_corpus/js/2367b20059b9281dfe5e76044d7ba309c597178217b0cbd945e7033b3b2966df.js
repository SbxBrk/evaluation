
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-1.0,-695.2537046384031,0.0,-884.5589341798778,-2.409339344548574,-684107.5805761532,3.0];
FuzzerInjectionPoint(5);
const v3 = [2.220446049250313e-16,1000.0,8.566580865150286,6.776866493043783e+306,-1000000.0];
FuzzerInjectionPoint(6);
class C4 {

    n(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
        a9[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(9);
        a9.length = a9;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v12 = new C4();
FuzzerInjectionPoint(13);
try { v12.n(C4, v2, v3, v3); } catch (e) {}