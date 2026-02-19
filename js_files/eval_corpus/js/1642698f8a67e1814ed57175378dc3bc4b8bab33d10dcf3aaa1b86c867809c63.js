
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return a2;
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
            this.constructor = f4;
FuzzerInjectionPoint(10);
            const v13 = this.constructor;
FuzzerInjectionPoint(11);
            let v14;
FuzzerInjectionPoint(12);
            try { v14 = v13(); } catch (e) {}
FuzzerInjectionPoint(13);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(14);
                class C19 {

                    static c = "127";

                }
FuzzerInjectionPoint(17);
                return a18;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            v14.length;
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    const v21 = new C5();
FuzzerInjectionPoint(23);
    return v21;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1(f1);