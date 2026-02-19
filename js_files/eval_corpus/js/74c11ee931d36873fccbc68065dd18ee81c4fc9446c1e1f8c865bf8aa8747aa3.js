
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
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            let v11;
FuzzerInjectionPoint(9);
            try { v11 = new v10(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f3;
FuzzerInjectionPoint(11);
            const v12 = this.constructor;
FuzzerInjectionPoint(12);
            let v13;
FuzzerInjectionPoint(13);
            try { v13 = v12(v12, a8, a7, v11, C4); } catch (e) {}
FuzzerInjectionPoint(14);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(15);
                return [("63515").fromCodePoint()];
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            v13.length;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C4(a2, f0, a2, a1);
FuzzerInjectionPoint(21);
    return a1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0(f0);