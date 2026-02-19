
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2129375742,-1960992397,738526576,3,43860,-536870912];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        F3[F3] = v0;
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
        } catch(e10) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
    ("10000").matchAll(f9);
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v2);
FuzzerInjectionPoint(16);