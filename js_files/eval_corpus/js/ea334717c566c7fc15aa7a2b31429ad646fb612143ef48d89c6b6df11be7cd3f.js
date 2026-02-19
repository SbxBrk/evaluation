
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
            Array(122);
FuzzerInjectionPoint(12);
            let v16;
FuzzerInjectionPoint(13);
            try { v16 = new v12(f3); } catch (e) {}
FuzzerInjectionPoint(14);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
                const v22 = Math.floor(a20);
FuzzerInjectionPoint(16);
                v22 & v22;
FuzzerInjectionPoint(17);
                return f3;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            v16.length;
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    const v25 = new C4(f0, f0, a2, f0);
FuzzerInjectionPoint(23);
    return v25;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();