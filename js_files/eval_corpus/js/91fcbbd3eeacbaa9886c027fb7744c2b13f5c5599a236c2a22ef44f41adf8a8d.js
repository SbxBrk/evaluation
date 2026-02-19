
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = [-1.0,-695.2537046384031,0.0,-884.5589341798778,-2.409339344548574,-684107.5805761532,3.0];
FuzzerInjectionPoint(6);
const v5 = [2.220446049250313e-16,1000.0,8.566580865150286,6.776866493043783e+306,-1000000.0];
FuzzerInjectionPoint(7);
class C6 {

    n(a8, a9, a10, a11) {
FuzzerInjectionPoint(9);
        function f12() {
FuzzerInjectionPoint(10);
            this[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(11);
            return Symbol;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        a11.valueOf = f12;
FuzzerInjectionPoint(14);
        a11.length = a11;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v16 = new C6();
FuzzerInjectionPoint(18);
try { v16.n(C6, v4, v5, v5); } catch (e) {}