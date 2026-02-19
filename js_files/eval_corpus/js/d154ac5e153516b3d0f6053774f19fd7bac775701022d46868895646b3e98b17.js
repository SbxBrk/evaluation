
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8) {
FuzzerInjectionPoint(3);
        const v17 = {

            ...a8,

            get c() {
FuzzerInjectionPoint(6);
                function f10(a11, a12) {
FuzzerInjectionPoint(7);
                    a12(f6);
FuzzerInjectionPoint(8);
                    return this;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                const v15 = new Promise(f10);
FuzzerInjectionPoint(11);
                v15.then(-1e-15, f6);
FuzzerInjectionPoint(12);
                return BigInt64Array;
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        return v17;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6(-6.229430822036162, f6());
FuzzerInjectionPoint(18);
    return a4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(21);
constructor().escape(BigInt64Array);