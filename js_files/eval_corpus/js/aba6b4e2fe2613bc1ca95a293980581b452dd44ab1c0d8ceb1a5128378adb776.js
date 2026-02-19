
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
            async function* f10(a11, a12) {
FuzzerInjectionPoint(8);
                return f10;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v13 = this.constructor;
FuzzerInjectionPoint(11);
            try { new v13(); } catch (e) {}
FuzzerInjectionPoint(12);
            this.constructor = f3;
FuzzerInjectionPoint(13);
            const v15 = this.constructor;
FuzzerInjectionPoint(14);
            let v16;
FuzzerInjectionPoint(15);
            try { v16 = new v15(); } catch (e) {}
FuzzerInjectionPoint(16);
            v16.length;
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    const v18 = new C4(f0, C4, f3, f0);
FuzzerInjectionPoint(20);
    return v18;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0, f0);