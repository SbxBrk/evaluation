
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v10(a9, f0, f0, this, this); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            let v13;
FuzzerInjectionPoint(12);
            try { v13 = new v12(f3); } catch (e) {}
FuzzerInjectionPoint(13);
            v13.length;
FuzzerInjectionPoint(14);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
                class C19 {

                }
FuzzerInjectionPoint(17);
                let v20;
FuzzerInjectionPoint(18);
                try { v20 = C19.apply(C19); } catch (e) {}
FuzzerInjectionPoint(19);
                return v20;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    new C4(a2, a1, f0, f0);
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0, f0);