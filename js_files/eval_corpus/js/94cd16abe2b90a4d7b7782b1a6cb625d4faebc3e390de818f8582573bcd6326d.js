
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    function f7(a8, a9) {
FuzzerInjectionPoint(3);
        const v14 = {

            ...a9,

            get c() {
FuzzerInjectionPoint(6);
                const v12 = new Promise(f3);
FuzzerInjectionPoint(7);
                v12.then(-1e-15, f7);
FuzzerInjectionPoint(8);
                return a4;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v14;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7(-6.229430822036162, f7(f3, f7));
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
BigInt64Array[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(17);
constructor().escape(BigInt64Array);