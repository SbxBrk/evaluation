
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            let {"length":v11,} = "boolean";
FuzzerInjectionPoint(8);
            const v12 = this.constructor;
FuzzerInjectionPoint(9);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f4;
FuzzerInjectionPoint(11);
            const v14 = this.constructor;
FuzzerInjectionPoint(12);
            let v15;
FuzzerInjectionPoint(13);
            try { v15 = new v14(a9, v14, v14); } catch (e) {}
FuzzerInjectionPoint(14);
            v15.length;
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    new C5(C5, a2, C5, f4);
FuzzerInjectionPoint(18);
    return "boolean";
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();