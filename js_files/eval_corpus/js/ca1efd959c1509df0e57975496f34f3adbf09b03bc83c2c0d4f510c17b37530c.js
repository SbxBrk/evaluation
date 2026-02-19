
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
            try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f3;
FuzzerInjectionPoint(11);
            const v13 = this.constructor;
FuzzerInjectionPoint(12);
            function f14(a15) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(15);
                for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(16);
                    v20 != (v20 - v20);
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                return a7;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            let v23;
FuzzerInjectionPoint(21);
            try { v23 = new v13(); } catch (e) {}
FuzzerInjectionPoint(22);
            v23.length;
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    new C4(f0, C4, a1, C4);
FuzzerInjectionPoint(26);
    return C4;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0(f0, f0);