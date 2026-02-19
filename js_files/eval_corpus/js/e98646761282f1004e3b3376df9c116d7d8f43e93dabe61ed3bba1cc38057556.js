
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0[1];
FuzzerInjectionPoint(4);
    const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
    const v5 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(6);
    const v6 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(7);
    const v15 = {

        m(a8, a9, a10) {
FuzzerInjectionPoint(9);
            function f11() {
FuzzerInjectionPoint(10);
                return f1;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            function f12(a13) {
FuzzerInjectionPoint(13);
                return a13;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            Object.defineProperty(v4, "g", { enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(16);
            v6();
FuzzerInjectionPoint(17);
            return v6;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    try { v15.m(v5, v6); } catch (e) {}
FuzzerInjectionPoint(21);
    return f1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(25);
f1();