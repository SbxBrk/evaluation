
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return "I3l0J";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            const v17 = {

                n(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
                    /[^A\[\]\{\}\(\)\%\^\ (?<a>.)\k<a>]/mdg;
FuzzerInjectionPoint(10);
                    return f1;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            const v18 = this.constructor;
FuzzerInjectionPoint(14);
            try { new v18(); } catch (e) {}
FuzzerInjectionPoint(15);
            this.constructor = f4;
FuzzerInjectionPoint(16);
            const v20 = this.constructor;
FuzzerInjectionPoint(17);
            let v21;
FuzzerInjectionPoint(18);
            try { v21 = v20("I3l0J", f4, v18); } catch (e) {}
FuzzerInjectionPoint(19);
            const v22 = {};
FuzzerInjectionPoint(20);
            v21.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    const v24 = new C5(f1, C5, a3, a2);
FuzzerInjectionPoint(24);
    return v24;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f1();