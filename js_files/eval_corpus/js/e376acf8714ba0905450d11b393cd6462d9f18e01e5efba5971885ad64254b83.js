
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(10);
            const v11 = this.constructor;
FuzzerInjectionPoint(11);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(12);
            this.constructor = f4;
FuzzerInjectionPoint(13);
            try {
FuzzerInjectionPoint(14);
            } finally {
FuzzerInjectionPoint(15);
                %PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            const v13 = this.constructor;
FuzzerInjectionPoint(18);
            let v14;
FuzzerInjectionPoint(19);
            try { v14 = new v13(); } catch (e) {}
FuzzerInjectionPoint(20);
            v14.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    new C5();
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f1(f1, f1);