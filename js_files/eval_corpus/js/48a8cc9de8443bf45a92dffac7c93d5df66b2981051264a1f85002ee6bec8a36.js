
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = Symbol.iterator;
FuzzerInjectionPoint(5);
const v9 = {

    [v5]() {
FuzzerInjectionPoint(7);
        const v8 = {

            next() {
FuzzerInjectionPoint(9);
                return this;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v8;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
class C10 {

    static {
FuzzerInjectionPoint(17);
        function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(18);
            try {
FuzzerInjectionPoint(19);
                [] = a15;
FuzzerInjectionPoint(20);
                const v17 = new f12(C10, f12, a14, a13);
FuzzerInjectionPoint(21);
                v17 < Symbol ? v17 : Symbol;
FuzzerInjectionPoint(22);
                a13[9] /= f0;
FuzzerInjectionPoint(23);
            } catch(e20) {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            return this;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f12(13n, 256n, v9);
FuzzerInjectionPoint(28);
    }

}