
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-1e-15,4.726110559714524,415.4558397307276,-3.5592627167190043e+307];
FuzzerInjectionPoint(2);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(4);
        function f5(a6, a7) {
FuzzerInjectionPoint(5);
            Object.defineProperty(v0, 3505, { enumerable: true, value: a6 });
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f5();
FuzzerInjectionPoint(9);
        f5(v0);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v10 = new C1();
FuzzerInjectionPoint(13);
try { v10.p(v10, v10, C1, v10); } catch (e) {}