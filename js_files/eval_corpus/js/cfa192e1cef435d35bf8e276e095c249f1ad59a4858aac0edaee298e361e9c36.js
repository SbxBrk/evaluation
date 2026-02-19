
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function F7(a9, a10) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        ("HJm").lastIndexOf(F7);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F1();
FuzzerInjectionPoint(10);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
eval(v0);
FuzzerInjectionPoint(13);