
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.4927423059376508e+308];
FuzzerInjectionPoint(2);
const v1 = /(?:a+)?pfoo(?<!bar)baz/udsgi;
FuzzerInjectionPoint(3);
const v3 = new Set();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    let [v5] = v3;
FuzzerInjectionPoint(6);
    const v18 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            const v9 = a7.name;
FuzzerInjectionPoint(9);
            let v10;
FuzzerInjectionPoint(10);
            try { v10 = v9(v1); } catch (e) {}
FuzzerInjectionPoint(11);
            v10 ?? v10;
FuzzerInjectionPoint(12);
            const v12 = v10 ?? v10;
FuzzerInjectionPoint(13);
            v12 ?? v12;
FuzzerInjectionPoint(14);
            a8.split();
FuzzerInjectionPoint(15);
            a8.charAt();
FuzzerInjectionPoint(16);
            a8.split(v0);
FuzzerInjectionPoint(17);
            a8.replace(v5, v10);
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    try { v18.p(f4); } catch (e) {}
FuzzerInjectionPoint(21);
    v18["p"]("p", "p");
FuzzerInjectionPoint(22);
    return f4;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v22 = f4();
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
function f25(a26, a27) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(29);
    v22();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v24.toString = f25;
FuzzerInjectionPoint(32);
class C29 extends Set {

    [v24] = v24;

}