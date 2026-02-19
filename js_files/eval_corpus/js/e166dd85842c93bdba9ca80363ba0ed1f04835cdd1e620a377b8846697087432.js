
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 584800.8220759579 + 584800.8220759579;
FuzzerInjectionPoint(2);
const v19 = {

    m(a3, a4, a5) {
FuzzerInjectionPoint(4);
        function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            ("undefined").localeCompare(("undefined").constructor.fromCharCode(1, 4294967296, F7, a12, v1, 584800.8220759579));
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        new F7();
FuzzerInjectionPoint(9);
        return 584800.8220759579;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v19.m();