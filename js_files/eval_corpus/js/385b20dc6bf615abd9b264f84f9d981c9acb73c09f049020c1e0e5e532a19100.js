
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
                const v20 = new SharedArrayBuffer(6, { maxByteLength: 10000 });
FuzzerInjectionPoint(13);
                Int8Array(v20);
FuzzerInjectionPoint(14);
                return 6;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            let v23 = 0;
FuzzerInjectionPoint(17);
            v23++;
FuzzerInjectionPoint(18);
            let v25;
FuzzerInjectionPoint(19);
            try { v25 = new v12(); } catch (e) {}
FuzzerInjectionPoint(20);
            v25.length;
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    new C4(a1, a2, f0, C4);
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();