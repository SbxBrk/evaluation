
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v5 = Array(122);
FuzzerInjectionPoint(4);
        const v8 = [0.3404125515056595,-801.8990533487378,a2];
FuzzerInjectionPoint(5);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
        class C11 extends Set {

        }
FuzzerInjectionPoint(8);
        v5.fill(f1);
FuzzerInjectionPoint(9);
        ({ __proto__: v5 }).toLocaleString(v0, 0.3404125515056595, v8, Array, v0).replace(v8);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f1(f1);
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);