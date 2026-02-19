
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
            try { new v10(a6, f3, v10, C4, f3); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            function f13() {
FuzzerInjectionPoint(12);
                do {
FuzzerInjectionPoint(13);
                } while (0)
FuzzerInjectionPoint(14);
                return this;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            let v15;
FuzzerInjectionPoint(17);
            try { v15 = new v12(); } catch (e) {}
FuzzerInjectionPoint(18);
            v15.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    new C4(f0, f3, a1, a2);
FuzzerInjectionPoint(22);
    return a1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();