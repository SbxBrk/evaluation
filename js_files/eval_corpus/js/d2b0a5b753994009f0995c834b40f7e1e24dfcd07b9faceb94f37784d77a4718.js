
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(a\nl)/mvsgi;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a2.constructor;
FuzzerInjectionPoint(4);
    v5.e = v5;
FuzzerInjectionPoint(5);
    const v9 = {

        p(a7, a8) {
FuzzerInjectionPoint(7);
            v5.f = this;
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f1(v0);
FuzzerInjectionPoint(14);
function f11() {
FuzzerInjectionPoint(15);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(16);
        f1(v12);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v10;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f14(a15, a16) {
FuzzerInjectionPoint(21);
    const t20 = ({ get: f11 }).get;
FuzzerInjectionPoint(22);
    t20();
FuzzerInjectionPoint(23);
    return v10;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f14(f14, v10);
FuzzerInjectionPoint(26);
f14();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(28);
f11();