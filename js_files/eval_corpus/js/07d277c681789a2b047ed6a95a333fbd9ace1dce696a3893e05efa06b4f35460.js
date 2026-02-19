
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v10 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            let v7 = a6 + a6;
FuzzerInjectionPoint(7);
            const v8 = v7++;
FuzzerInjectionPoint(8);
            v7[7];
FuzzerInjectionPoint(9);
            return v8;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v10.p();
FuzzerInjectionPoint(13);
    v10.p(f3, v0);
FuzzerInjectionPoint(14);
    return f3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
function f16(a17, a18) {
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(21);
    v13();
FuzzerInjectionPoint(22);
    return a18;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v15.toString = f16;
FuzzerInjectionPoint(25);
class C20 extends Set {

    [v15] = v15;

}