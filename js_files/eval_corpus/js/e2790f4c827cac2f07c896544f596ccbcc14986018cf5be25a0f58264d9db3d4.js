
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
            function f11() {
FuzzerInjectionPoint(8);
                let [v12,v13,v14] = BigInt64Array;
FuzzerInjectionPoint(9);
                return a10;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v15 = this.constructor;
FuzzerInjectionPoint(12);
            let v16;
FuzzerInjectionPoint(13);
            try { v16 = new v15(); } catch (e) {}
FuzzerInjectionPoint(14);
            this.constructor = f4;
FuzzerInjectionPoint(15);
            const v17 = this.constructor;
FuzzerInjectionPoint(16);
            let v18;
FuzzerInjectionPoint(17);
            try { v18 = new v17(v16, a3, a3); } catch (e) {}
FuzzerInjectionPoint(18);
            v18.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    new C5(C5, f4, BigInt64Array, f4);
FuzzerInjectionPoint(22);
    return BigInt64Array;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1();