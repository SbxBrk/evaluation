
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
            do {
FuzzerInjectionPoint(8);
            } while (0)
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
    const v16 = new C4();
FuzzerInjectionPoint(19);
    return v16;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();