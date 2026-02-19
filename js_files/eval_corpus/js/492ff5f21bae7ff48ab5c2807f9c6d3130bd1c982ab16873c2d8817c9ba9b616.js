
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = undefined ?? undefined;
FuzzerInjectionPoint(2);
const v3 = new Set();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    let [v5] = v3;
FuzzerInjectionPoint(5);
    const v16 = {

        p(a7, a8) {
FuzzerInjectionPoint(7);
            const v11 = new Float32Array(129);
FuzzerInjectionPoint(8);
            const v12 = v11[58];
FuzzerInjectionPoint(9);
            Math.acosh(v1);
FuzzerInjectionPoint(10);
            Math.sign(v12);
FuzzerInjectionPoint(11);
            return Set;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v16.p();
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f4();
FuzzerInjectionPoint(18);
v18();
FuzzerInjectionPoint(19);
const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f21(a22, a23) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(22);
    v18();
FuzzerInjectionPoint(23);
    return a23;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v20.toString = f21;
FuzzerInjectionPoint(26);
class C25 extends Set {

    [v20] = v20;

}