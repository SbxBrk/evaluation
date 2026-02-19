
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            try { this.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f3;
FuzzerInjectionPoint(11);
            let v13 = 3;
FuzzerInjectionPoint(12);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(13);
                for (; a15;) {
FuzzerInjectionPoint(14);
                    v13 = a15;
FuzzerInjectionPoint(15);
                }
FuzzerInjectionPoint(16);
                return f14;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            const v18 = this.constructor;
FuzzerInjectionPoint(19);
            let v19;
FuzzerInjectionPoint(20);
            try { v19 = new v18(); } catch (e) {}
FuzzerInjectionPoint(21);
            v19.f;
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C4();
FuzzerInjectionPoint(25);
    return a1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0(f0, f0);