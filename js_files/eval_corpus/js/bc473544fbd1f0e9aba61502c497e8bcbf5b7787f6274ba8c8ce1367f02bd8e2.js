
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

            n(a4, a5) {
FuzzerInjectionPoint(5);
                a4 % a4;
FuzzerInjectionPoint(6);
            }

        }
FuzzerInjectionPoint(8);
        /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    constructor(v0, v0, f1).unescape(f1);
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);