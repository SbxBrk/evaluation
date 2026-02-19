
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
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            function f13(a14, a15) {
FuzzerInjectionPoint(12);
                a14 = f3;
FuzzerInjectionPoint(13);
                return a15;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            let v16 = 0;
FuzzerInjectionPoint(16);
            while ((() => {
FuzzerInjectionPoint(17);
                    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(18);
                    }
FuzzerInjectionPoint(19);
                    return v16;
FuzzerInjectionPoint(20);
                })()) {
FuzzerInjectionPoint(21);
                v16++;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            let v19;
FuzzerInjectionPoint(24);
            try { v19 = new v12(v10); } catch (e) {}
FuzzerInjectionPoint(25);
            v19.length;
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    new C4();
FuzzerInjectionPoint(29);
    return f3;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();