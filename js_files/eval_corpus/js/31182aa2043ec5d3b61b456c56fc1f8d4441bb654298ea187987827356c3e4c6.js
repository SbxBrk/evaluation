
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    p() {
FuzzerInjectionPoint(5);
        function f3(a4, a5) {
FuzzerInjectionPoint(6);
            a5?.[148].toReversed();
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3(f0, f3);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v9 = new C1();
FuzzerInjectionPoint(13);
const t12 = "dotAll";
FuzzerInjectionPoint(14);
t12.__proto__ = C1;
FuzzerInjectionPoint(15);
try { v9.p(); } catch (e) {}