
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            for (const v10 in a2) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v11 = this.constructor;
FuzzerInjectionPoint(10);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(11);
            this.constructor = f3;
FuzzerInjectionPoint(12);
            const v13 = this.constructor;
FuzzerInjectionPoint(13);
            let v14;
FuzzerInjectionPoint(14);
            try { v14 = new v13(); } catch (e) {}
FuzzerInjectionPoint(15);
            v14.length;
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    new C4(a2, f0, a2, a1);
FuzzerInjectionPoint(19);
    return C4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0(f0, f0);