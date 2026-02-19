
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            function f13() {
FuzzerInjectionPoint(12);
                do {
FuzzerInjectionPoint(13);
                } while ((() => {
FuzzerInjectionPoint(14);
                        function f15() {
FuzzerInjectionPoint(15);
                            return f0;
FuzzerInjectionPoint(16);
                        }
FuzzerInjectionPoint(17);
                        return 0;
FuzzerInjectionPoint(18);
                    })())
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            let v16;
FuzzerInjectionPoint(21);
            try { v16 = new v12(a2, f3, f13, f0); } catch (e) {}
FuzzerInjectionPoint(22);
            v16.length;
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    new C4();
FuzzerInjectionPoint(26);
    return f0;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0();