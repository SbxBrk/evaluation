
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        new F1(v0, F1, v0, f7);
FuzzerInjectionPoint(7);
        return f7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = f7();
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
    function f13(a14, a15) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(14);
        v9();
FuzzerInjectionPoint(15);
        return a15;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v12.toString = f13;
FuzzerInjectionPoint(18);
    class C17 extends Set {

        [v12] = v12;

    }
FuzzerInjectionPoint(21);
`;
FuzzerInjectionPoint(22);
eval(v0);