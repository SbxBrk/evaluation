
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    const v12 = {

        set a(a5) {
FuzzerInjectionPoint(5);
        },

        toString(a7, a8) {
FuzzerInjectionPoint(7);
        },

        [-4294967295](a10) {
FuzzerInjectionPoint(9);
        },

        get b() {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    function f13() {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14(a15) {
FuzzerInjectionPoint(16);
        f14.length = f14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Object.defineProperty(v12, 65536, { enumerable: true, get: f13, set: f14 });
FuzzerInjectionPoint(19);
    v12.f = v12;
FuzzerInjectionPoint(20);
    class C16 {

        static {
FuzzerInjectionPoint(22);
            function f18() {
FuzzerInjectionPoint(23);
                return f18;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            function f19(a20) {
FuzzerInjectionPoint(26);
                return C16;
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            Object.defineProperty(this, -2, { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(29);
        }

    }
FuzzerInjectionPoint(31);
    try { new C16(); } catch (e) {}
FuzzerInjectionPoint(32);
    v12[65536] = v12;
FuzzerInjectionPoint(33);
    Map.name;
FuzzerInjectionPoint(34);
    const v24 = new Map();
FuzzerInjectionPoint(35);
    try { v24.set(f1, f14); } catch (e) {}
FuzzerInjectionPoint(36);
    return v12;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f1();
FuzzerInjectionPoint(39);
f1();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(41);
f1();