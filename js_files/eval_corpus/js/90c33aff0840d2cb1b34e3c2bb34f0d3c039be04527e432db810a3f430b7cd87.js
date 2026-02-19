
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(10);
            this.constructor = f3;
FuzzerInjectionPoint(11);
            const v13 = this.constructor;
FuzzerInjectionPoint(12);
            let v14;
FuzzerInjectionPoint(13);
            try { v14 = new v13(f3); } catch (e) {}
FuzzerInjectionPoint(14);
            v14.length;
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    new C4();
FuzzerInjectionPoint(18);
    return a2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0, f0);