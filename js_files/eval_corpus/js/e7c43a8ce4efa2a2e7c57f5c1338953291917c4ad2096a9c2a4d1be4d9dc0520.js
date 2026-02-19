
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return "I3l0J";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
            const v12 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f5;
FuzzerInjectionPoint(10);
            const v14 = this.constructor;
FuzzerInjectionPoint(11);
            let v15;
FuzzerInjectionPoint(12);
            try { v15 = v14("I3l0J", f5, v12); } catch (e) {}
FuzzerInjectionPoint(13);
            const v20 = {

                ["kS2QU"](a17, a18) {
FuzzerInjectionPoint(15);
                    /\011[\ca]/msgiy;
FuzzerInjectionPoint(16);
                },

            };
FuzzerInjectionPoint(18);
            v15.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    new C6(a4, "kS2QU", f5, f5);
FuzzerInjectionPoint(22);
    return a4;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f2("kS2QU", "I3l0J");