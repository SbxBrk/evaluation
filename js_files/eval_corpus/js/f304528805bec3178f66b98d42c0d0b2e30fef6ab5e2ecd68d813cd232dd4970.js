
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
            function f12(a13, a14, a15) {
FuzzerInjectionPoint(11);
                for (; a13;) {
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v16 = this.constructor;
FuzzerInjectionPoint(15);
            let v17;
FuzzerInjectionPoint(16);
            try { v17 = new v16(); } catch (e) {}
FuzzerInjectionPoint(17);
            v17.f;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C4(a2, a2, a1, f0);
FuzzerInjectionPoint(21);
    return f3;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0(f0, f0);