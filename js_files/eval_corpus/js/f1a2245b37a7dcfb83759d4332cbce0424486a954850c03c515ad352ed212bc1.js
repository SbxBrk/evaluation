
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
            return f3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f4() {
FuzzerInjectionPoint(8);
            return f3;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(f3, "finally", { enumerable: true, get: f4 });
FuzzerInjectionPoint(11);
        class C5 extends f3 {

            static {
FuzzerInjectionPoint(13);
                try {
FuzzerInjectionPoint(14);
                    super.finally();
FuzzerInjectionPoint(15);
                } catch(e8) {
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
            }

        }
FuzzerInjectionPoint(19);
        return this;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f2.prototype.constructor();
FuzzerInjectionPoint(22);
    f2();
FuzzerInjectionPoint(23);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
    f2();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F0();
FuzzerInjectionPoint(27);
new F0();