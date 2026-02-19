
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
const v4 = v3[268435441];
FuzzerInjectionPoint(6);
let v5 = f0();
FuzzerInjectionPoint(7);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F7(14, f0, v3);
FuzzerInjectionPoint(11);
function* f13(a14, a15, a16) {
FuzzerInjectionPoint(12);
    for (let i19 = 0, i20 = 10;

        (() => {
FuzzerInjectionPoint(14);
            const v21 = i19 < i20;
FuzzerInjectionPoint(15);
            v21 && v21;
FuzzerInjectionPoint(16);
            return v21;
FuzzerInjectionPoint(17);
        })();

        ) {
FuzzerInjectionPoint(19);
        const v27 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(20);
        /gp1vn/mdsgy;
FuzzerInjectionPoint(21);
        v4();
FuzzerInjectionPoint(22);
        v5 = (yield v27);
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f13();
FuzzerInjectionPoint(26);
f13();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(28);
f13();