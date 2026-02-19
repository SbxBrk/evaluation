
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    m(a4) {
FuzzerInjectionPoint(6);
        this.toJSON = F0;
FuzzerInjectionPoint(7);
        function f5(a6, a7) {
FuzzerInjectionPoint(8);
            return a7;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v10 = ["function",this];
FuzzerInjectionPoint(11);
        Worker(f5, { arguments: v10, type: "function" });
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v13 = new C2();
FuzzerInjectionPoint(15);
try { v13.m(); } catch (e) {}