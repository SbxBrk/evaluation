
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return 3540;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            const v11 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(9);
            function f13() {
FuzzerInjectionPoint(10);
                for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(11);
                    v14 ? v14 : 901183.0124282748;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                return v11;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            this.constructor = f4;
FuzzerInjectionPoint(16);
            const v17 = this.constructor;
FuzzerInjectionPoint(17);
            let v18;
FuzzerInjectionPoint(18);
            try { v18 = v17(); } catch (e) {}
FuzzerInjectionPoint(19);
            v18.length;
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    new C5(f1, 3540, a3, f1);
FuzzerInjectionPoint(23);
    return a2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1(3540, 3540);