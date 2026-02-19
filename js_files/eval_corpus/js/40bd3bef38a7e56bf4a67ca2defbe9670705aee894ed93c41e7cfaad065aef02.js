
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0,-695.2537046384031,0.0,-884.5589341798778,-2.409339344548574,-684107.5805761532,3.0];
FuzzerInjectionPoint(2);
const v1 = [2.220446049250313e-16,1000.0,8.566580865150286,6.776866493043783e+306,-1000000.0];
FuzzerInjectionPoint(3);
class C2 {

    n(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            return Date.now();
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        a7.valueOf = f8;
FuzzerInjectionPoint(9);
        a7.length = a7;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v11 = new C2();
FuzzerInjectionPoint(13);
try { v11.n(C2, v0, v1, v1); } catch (e) {}