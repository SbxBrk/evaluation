
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        function f3() {
FuzzerInjectionPoint(6);
            return f3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v6 = ("string").constructor.prototype;
FuzzerInjectionPoint(9);
        JSON.stringify(Array, Array(v6));
FuzzerInjectionPoint(10);
        class C11 extends f3 {

            static {
FuzzerInjectionPoint(12);
                try {
FuzzerInjectionPoint(13);
                    super.finally();
FuzzerInjectionPoint(14);
                } catch(e14) {
FuzzerInjectionPoint(15);
                }
FuzzerInjectionPoint(16);
                function f15(a16, a17, a18) {
FuzzerInjectionPoint(17);
                    const v19 = async (a20, a21, a22) => {
FuzzerInjectionPoint(18);
                        return a21;
FuzzerInjectionPoint(19);
                    };
FuzzerInjectionPoint(20);
                    return v6;
FuzzerInjectionPoint(21);
                }
FuzzerInjectionPoint(22);
            }

        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();