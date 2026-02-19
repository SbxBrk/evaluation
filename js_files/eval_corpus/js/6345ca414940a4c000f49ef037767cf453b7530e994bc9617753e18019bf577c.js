
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
            a9 >>> a9;
FuzzerInjectionPoint(8);
            function f13() {
FuzzerInjectionPoint(9);
                const v15 = {

                    get g() {
FuzzerInjectionPoint(11);
                        return f13;
FuzzerInjectionPoint(12);
                    },

                };
FuzzerInjectionPoint(14);
                return a10;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            const v17 = new BigUint64Array();
FuzzerInjectionPoint(17);
            function f18(a19, a20, a21) {
FuzzerInjectionPoint(18);
                v17[185];
FuzzerInjectionPoint(19);
                return f0;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return F2;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        f8(F2);
FuzzerInjectionPoint(24);
        %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return f0;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0();