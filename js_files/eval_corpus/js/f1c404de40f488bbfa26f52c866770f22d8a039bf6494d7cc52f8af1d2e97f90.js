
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
            function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
                for (let [v15,v16,,v17] of "map") {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                return a13;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v18 = this.constructor;
FuzzerInjectionPoint(13);
            try { new v18(); } catch (e) {}
FuzzerInjectionPoint(14);
            this.constructor = f3;
FuzzerInjectionPoint(15);
            const v20 = this.constructor;
FuzzerInjectionPoint(16);
            let v21;
FuzzerInjectionPoint(17);
            try { v21 = new v20(); } catch (e) {}
FuzzerInjectionPoint(18);
            v21.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    new C4(f0, a1, f3, f3);
FuzzerInjectionPoint(22);
    return C4;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();