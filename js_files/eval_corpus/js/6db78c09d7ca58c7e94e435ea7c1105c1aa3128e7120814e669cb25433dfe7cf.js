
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
            function f10() {
FuzzerInjectionPoint(8);
                switch (151) {

                }
FuzzerInjectionPoint(10);
                return a9;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v12 = this.constructor;
FuzzerInjectionPoint(13);
            try { new v12(f10); } catch (e) {}
FuzzerInjectionPoint(14);
            this.constructor = f3;
FuzzerInjectionPoint(15);
            const v14 = this.constructor;
FuzzerInjectionPoint(16);
            let v15;
FuzzerInjectionPoint(17);
            try { v15 = new v14(); } catch (e) {}
FuzzerInjectionPoint(18);
            v15.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v17 = new C4(C4, C4, a2, f3);
FuzzerInjectionPoint(22);
    return v17;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();