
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
            function f10() {
FuzzerInjectionPoint(8);
                for (const v12 in -19482) {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                return a9;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v13 = this.constructor;
FuzzerInjectionPoint(13);
            try { new v13(); } catch (e) {}
FuzzerInjectionPoint(14);
            this.constructor = f3;
FuzzerInjectionPoint(15);
            const v15 = this.constructor;
FuzzerInjectionPoint(16);
            let v16;
FuzzerInjectionPoint(17);
            try { v16 = new v15(); } catch (e) {}
FuzzerInjectionPoint(18);
            v16.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v18 = new C4();
FuzzerInjectionPoint(22);
    return v18;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0(f0, f0);