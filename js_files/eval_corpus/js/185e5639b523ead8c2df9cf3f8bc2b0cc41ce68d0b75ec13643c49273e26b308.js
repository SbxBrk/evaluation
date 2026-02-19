
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C4 extends f3 {

            static {
FuzzerInjectionPoint(8);
                let v6 = this.length;
FuzzerInjectionPoint(9);
                v6--;
FuzzerInjectionPoint(10);
                try {
FuzzerInjectionPoint(11);
                    super.finally();
FuzzerInjectionPoint(12);
                } catch(e9) {
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
            }

        }
FuzzerInjectionPoint(16);
        return f3;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v10 = f2.prototype;
FuzzerInjectionPoint(19);
    v10.constructor();
FuzzerInjectionPoint(20);
    f2();
FuzzerInjectionPoint(21);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(22);
    f2();
FuzzerInjectionPoint(23);
    return v10;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();