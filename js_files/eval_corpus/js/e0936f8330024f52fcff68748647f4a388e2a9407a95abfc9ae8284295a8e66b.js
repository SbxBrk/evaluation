
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    [536870912,4];
FuzzerInjectionPoint(4);
    v0--;
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(8);
    const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(9);
    v6[v8] = f4;
FuzzerInjectionPoint(10);
    const v9 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(11);
    const v19 = {

        m(a11, a12, a13) {
FuzzerInjectionPoint(13);
            function f14() {
FuzzerInjectionPoint(14);
                a11[Symbol];
FuzzerInjectionPoint(15);
                return a12;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            function f16(a17) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            Object.defineProperty(v8, "g", { enumerable: true, get: f14, set: f16 });
FuzzerInjectionPoint(20);
            v9();
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    try { v19.m(); } catch (e) {}
FuzzerInjectionPoint(24);
    return f1;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(28);
f1();