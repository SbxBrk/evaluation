
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        function f8() {
FuzzerInjectionPoint(5);
            Array["isArray"](..."isArray");
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f11() {
FuzzerInjectionPoint(8);
            const v12 = new f8();
FuzzerInjectionPoint(9);
            const t8 = v12.constructor;
FuzzerInjectionPoint(10);
            t8();
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f11();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(15);
        return F0;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
    f6();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = new F0();
FuzzerInjectionPoint(21);
new F0(F0, v18, v18, v18);
FuzzerInjectionPoint(22);