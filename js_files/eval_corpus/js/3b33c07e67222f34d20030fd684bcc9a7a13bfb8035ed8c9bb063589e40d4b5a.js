
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -536870912;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    p() {
FuzzerInjectionPoint(6);
        function f4(a5, a6) {
FuzzerInjectionPoint(7);
            a6?.[148].setSeconds();
FuzzerInjectionPoint(8);
            return f1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(f4, 148, { enumerable: true, value: -536870912 });
FuzzerInjectionPoint(11);
        f4(f1, f4);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v10 = new C2();
FuzzerInjectionPoint(15);
try { v10.p(v10); } catch (e) {}