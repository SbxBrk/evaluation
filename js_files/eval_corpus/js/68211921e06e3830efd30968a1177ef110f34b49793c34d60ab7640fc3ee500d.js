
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
            switch (a1) {

                case f3:
FuzzerInjectionPoint(10);
                    break;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            for (let [i14, i15] = (() => {
FuzzerInjectionPoint(13);
                    -1223267581 ^ -1223267581;
FuzzerInjectionPoint(14);
                    return [0, -1223267581];
FuzzerInjectionPoint(15);
                })();

                i14;

                ) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            try { new v10(a1, this); } catch (e) {}
FuzzerInjectionPoint(20);
            this.constructor = f3;
FuzzerInjectionPoint(21);
            const v21 = this.constructor;
FuzzerInjectionPoint(22);
            let v22;
FuzzerInjectionPoint(23);
            try { v22 = v21(); } catch (e) {}
FuzzerInjectionPoint(24);
            v22.length;
FuzzerInjectionPoint(25);
        }

    }
FuzzerInjectionPoint(27);
    new C4();
FuzzerInjectionPoint(28);
    return f0;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0(f0);