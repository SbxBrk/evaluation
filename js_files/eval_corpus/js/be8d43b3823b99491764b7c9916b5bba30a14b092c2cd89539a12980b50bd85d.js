
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?:a+)?pfoo(?<!bar)baz/udsgi;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v17 = {

        p(a5, a6) {
FuzzerInjectionPoint(5);
            const v7 = a5.name;
FuzzerInjectionPoint(6);
            try { v7(v1); } catch (e) {}
FuzzerInjectionPoint(7);
            const v9 = a6[0];
FuzzerInjectionPoint(8);
            v9 ?? v9;
FuzzerInjectionPoint(9);
            const v13 = Math.fround(-922769189);
FuzzerInjectionPoint(10);
            (12 + Math).codePointAt(v13);
FuzzerInjectionPoint(11);
            return v9 ?? v9;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v17.p(f3); } catch (e) {}
FuzzerInjectionPoint(15);
    v17["p"]("p", "p");
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v21 = f3();
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
function f24(a25, a26) {
FuzzerInjectionPoint(22);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(23);
    v21();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v23.toString = f24;
FuzzerInjectionPoint(26);
class C28 extends Set {

    [v23] = v23;

}