
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        static {
FuzzerInjectionPoint(7);
            ("undefined").split(this);
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v0);