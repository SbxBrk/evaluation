
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        class C3 {

            n(a5, a6) {
FuzzerInjectionPoint(6);
                a5 % a5;
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
        return v1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    constructor().unescape(f2);
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);