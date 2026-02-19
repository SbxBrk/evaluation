
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return 3540;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            const v11 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f4;
FuzzerInjectionPoint(10);
            const v13 = this.constructor;
FuzzerInjectionPoint(11);
            let v14;
FuzzerInjectionPoint(12);
            try { v14 = v13(); } catch (e) {}
FuzzerInjectionPoint(13);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(14);
                class C19 {

                    static {
FuzzerInjectionPoint(16);
                    }

                }
FuzzerInjectionPoint(18);
                function f21() {
FuzzerInjectionPoint(19);
                    return Uint8ClampedArray;
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                return a7;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            v14.length;
FuzzerInjectionPoint(24);
        }

    }
FuzzerInjectionPoint(26);
    new C5(f1, a3, C5, 3540);
FuzzerInjectionPoint(27);
    return a2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1();