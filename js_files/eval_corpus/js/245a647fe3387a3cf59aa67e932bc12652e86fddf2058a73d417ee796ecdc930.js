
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
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            let v11;
FuzzerInjectionPoint(9);
            try { v11 = new v10(f0, a1, a8, f0, v10); } catch (e) {}
FuzzerInjectionPoint(10);
            super[v11];
FuzzerInjectionPoint(11);
            this.constructor = f3;
FuzzerInjectionPoint(12);
            const v13 = this.constructor;
FuzzerInjectionPoint(13);
            let v14;
FuzzerInjectionPoint(14);
            try { v14 = new v13(f3); } catch (e) {}
FuzzerInjectionPoint(15);
            async function f16(a17, a18, a19) {
FuzzerInjectionPoint(16);
                (await Set).call();
FuzzerInjectionPoint(17);
                return f3;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            v14.length;
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    new C4();
FuzzerInjectionPoint(23);
    return C4;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();