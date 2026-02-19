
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
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(11);
                let v13 = 0;
FuzzerInjectionPoint(12);
                do {
FuzzerInjectionPoint(13);
                    v13++;
FuzzerInjectionPoint(14);
                } while (v13 < 6)
FuzzerInjectionPoint(15);
            }

            const v17 = this.constructor;

            let v18;

            try { v18 = new v17(); } catch (e) {}

            v18.length;
FuzzerInjectionPoint(20);
        }

    }

    new C4();

    return a2;

}

f0(f0, f0);