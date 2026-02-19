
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
            let v12 = 3;
FuzzerInjectionPoint(11);
            function f13(a14, a15, a16) {
FuzzerInjectionPoint(12);
                for (; a14;) {
FuzzerInjectionPoint(13);
                    v12 = a14;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            const v17 = this.constructor;
FuzzerInjectionPoint(17);
            let v18;
FuzzerInjectionPoint(18);
            try { v18 = new v17(f0); } catch (e) {}
FuzzerInjectionPoint(19);
            v18.f;
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    new C4();
FuzzerInjectionPoint(23);
    return a2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();