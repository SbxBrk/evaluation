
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
            try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            let v12;
FuzzerInjectionPoint(10);
            try { v12 = new v11(); } catch (e) {}
FuzzerInjectionPoint(11);
            v12 ?? v12;
FuzzerInjectionPoint(12);
            this.constructor = f3;

            const v14 = this.constructor;
FuzzerInjectionPoint(14);
            let v15;
FuzzerInjectionPoint(15);
            try { v15 = new v14(f3); } catch (e) {}
FuzzerInjectionPoint(16);
            async function f17(a18, a19, a20) {
FuzzerInjectionPoint(17);
                (await Set).call();
FuzzerInjectionPoint(18);
                return f3;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            v15.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    new C4();
FuzzerInjectionPoint(24);
    return a2;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();