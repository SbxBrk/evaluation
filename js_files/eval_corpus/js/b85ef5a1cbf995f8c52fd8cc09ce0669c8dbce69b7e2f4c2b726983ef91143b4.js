
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(f2, "finally", { enumerable: true, get: C0 });
FuzzerInjectionPoint(8);
    class C3 extends f2 {

        static {
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                super.finally();
FuzzerInjectionPoint(12);
            } catch(e6) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    return C0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1.prototype.constructor();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();