
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0,21459];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            switch (a2) {

                case f4:
FuzzerInjectionPoint(11);
                    v0 >> a3;
FuzzerInjectionPoint(12);
                    break;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            let v13;
FuzzerInjectionPoint(15);
            try { v13 = new v11(v0); } catch (e) {}
FuzzerInjectionPoint(16);
            this.constructor = f4;
FuzzerInjectionPoint(17);
            const v14 = this.constructor;
FuzzerInjectionPoint(18);
            let v15;
FuzzerInjectionPoint(19);
            try { v15 = v14(a7, f1, v14, v13, a3); } catch (e) {}
FuzzerInjectionPoint(20);
            v15.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    const v17 = new C5();
FuzzerInjectionPoint(24);
    return v17;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f1(f1);