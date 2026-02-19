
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
            try { new v10(a9, f3, this); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            let v13;
FuzzerInjectionPoint(12);
            try { v13 = v12(); } catch (e) {}
FuzzerInjectionPoint(13);
            let c = this;
FuzzerInjectionPoint(14);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
                class C19 {

                    constructor(a21, a22) {
FuzzerInjectionPoint(17);
                    }

                }
FuzzerInjectionPoint(19);
                return a16;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            v13.length;
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    const v24 = new C4(f0, f3, f0, f0);
FuzzerInjectionPoint(25);
    return v24;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0(f0);