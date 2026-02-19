
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return Int16Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            for (const v11 in a3) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v12 = this.constructor;
FuzzerInjectionPoint(10);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(11);
            this.constructor = f4;
FuzzerInjectionPoint(12);
            const v14 = this.constructor;
FuzzerInjectionPoint(13);
            let v15;
FuzzerInjectionPoint(14);
            try { v15 = new v14(); } catch (e) {}
FuzzerInjectionPoint(15);
            v15.length;
FuzzerInjectionPoint(16);
            for (let [i19, i20] = (() => {
FuzzerInjectionPoint(17);
                    0 >> 0;
FuzzerInjectionPoint(18);
                    return [0, Int16Array];
FuzzerInjectionPoint(19);
                })();

                i19;

                ) {
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    new C5(a2, C5, f4, a2);
FuzzerInjectionPoint(26);
    return a2;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f1();