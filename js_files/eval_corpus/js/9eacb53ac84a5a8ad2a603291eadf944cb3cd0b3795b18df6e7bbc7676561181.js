
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            const v11 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f4;
FuzzerInjectionPoint(10);
            const v13 = this.constructor;
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
                super.toString(-128);
FuzzerInjectionPoint(13);
            } catch(e15) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            let v16;
FuzzerInjectionPoint(16);
            try { v16 = new v13(); } catch (e) {}
FuzzerInjectionPoint(17);
            v16.length;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    const v18 = new C5();
FuzzerInjectionPoint(21);
    return v18;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1(f1, -128);