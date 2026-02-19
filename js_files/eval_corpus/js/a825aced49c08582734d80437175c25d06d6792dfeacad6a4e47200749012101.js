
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
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            let v13;
FuzzerInjectionPoint(12);
            try { v13 = new v12(v10, v10, a9, a9, v12); } catch (e) {}
FuzzerInjectionPoint(13);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
                const v19 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(15);
                return a17;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            v13.length;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C4(C4, a1, f3, f3);
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();