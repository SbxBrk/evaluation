
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ([536870912,4])[1];
FuzzerInjectionPoint(3);
    v2 - v2;
FuzzerInjectionPoint(4);
    v2 - v2;
FuzzerInjectionPoint(5);
    const v6 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(6);
    const v7 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(7);
    const v14 = {

        m(a9, a10, a11) {
FuzzerInjectionPoint(9);
            a11.prototype.toDateString();
FuzzerInjectionPoint(10);
            return f0;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    try { v14.m(v6, v7, Date); } catch (e) {}
FuzzerInjectionPoint(14);
    return v6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();