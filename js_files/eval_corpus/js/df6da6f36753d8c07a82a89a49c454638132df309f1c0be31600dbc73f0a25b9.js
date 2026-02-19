
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    class C3 {

        static {
FuzzerInjectionPoint(5);
            ("undefined").split(this);
FuzzerInjectionPoint(6);
            /(?:ab)+/msgi;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v0);