
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v42 = {

    valueOf(a16) {
FuzzerInjectionPoint(3);
        function f20(a21, a22) {
FuzzerInjectionPoint(4);
            function F23(a25, a26, a27) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                this.o(f20);
FuzzerInjectionPoint(7);
                eval("-9007199254740990");
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            eval("2147483648");
FuzzerInjectionPoint(10);
            return eval;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return 4294967296;
FuzzerInjectionPoint(13);
    },

};