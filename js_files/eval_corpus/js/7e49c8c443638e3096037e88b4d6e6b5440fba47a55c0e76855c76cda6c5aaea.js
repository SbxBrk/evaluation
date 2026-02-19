
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(a\nl)/mvsgi;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v0, "constructor", { configurable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(10);
    const v8 = a5.constructor;
FuzzerInjectionPoint(11);
    const v12 = {

        p(a10, a11) {
FuzzerInjectionPoint(13);
            v8.f = this;
FuzzerInjectionPoint(14);
            return a10;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v13 = f4(v0);
FuzzerInjectionPoint(20);
function f14() {
FuzzerInjectionPoint(21);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(22);
        f4(v15);
FuzzerInjectionPoint(23);
        const v19 = {

            [Symbol]() {
FuzzerInjectionPoint(25);
            },

        };
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return v13;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
function f20(a21, a22) {
FuzzerInjectionPoint(31);
    const t30 = ({ get: f14 }).get;
FuzzerInjectionPoint(32);
    t30();
FuzzerInjectionPoint(33);
    return v0;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f20();
FuzzerInjectionPoint(36);
f20();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(38);
f14();