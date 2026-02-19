
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = ([536870912,4])[1];
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(8);
    t6[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
    const v9 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(10);
    const v10 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(11);
    const v19 = {

        m(a12, a13, a14) {
FuzzerInjectionPoint(13);
            function f15() {
FuzzerInjectionPoint(14);
                return a14;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            function f16(a17) {
FuzzerInjectionPoint(17);
                return f0;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            Object.defineProperty(a13, "g", { enumerable: true, get: f15, set: f16 });
FuzzerInjectionPoint(20);
            new a14();
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    try { v19.m(v9, v10); } catch (e) {}
FuzzerInjectionPoint(24);
    v2 % v2;
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();