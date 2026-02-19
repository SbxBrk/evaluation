
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            ("undefined").constructor.fromCharCode(undefined).concat(a9).localeCompare(a10);
FuzzerInjectionPoint(6);
            return a3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f7(f7, f7, f7);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F1();
FuzzerInjectionPoint(11);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);
FuzzerInjectionPoint(14);