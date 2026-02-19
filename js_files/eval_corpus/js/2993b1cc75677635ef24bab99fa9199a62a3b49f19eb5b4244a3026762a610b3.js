
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    a3 ?? a3;
FuzzerInjectionPoint(3);
    const v13 = {

        set a(a6) {
FuzzerInjectionPoint(5);
        },

        toString(a8, a9) {
FuzzerInjectionPoint(7);
            return a3;
FuzzerInjectionPoint(8);
        },

        [-4294967295](a11) {
FuzzerInjectionPoint(10);
        },

        get b() {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v13.f = -11;
FuzzerInjectionPoint(15);
    function f14() {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f15(a16) {
FuzzerInjectionPoint(18);
        f15.length = f15;
FuzzerInjectionPoint(19);
        return -11;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    Object.defineProperty(v13, 65536, { enumerable: true, get: f14, set: f15 });
FuzzerInjectionPoint(22);
    v13.f = v13;
FuzzerInjectionPoint(23);
    class C17 {

        static {
FuzzerInjectionPoint(25);
            function f19() {
FuzzerInjectionPoint(26);
                return f19;
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            function f20(a21) {
FuzzerInjectionPoint(29);
                return C17;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            Object.defineProperty(this, -2, { enumerable: true, get: f19, set: f20 });
FuzzerInjectionPoint(32);
        }

    }
FuzzerInjectionPoint(34);
    try { new C17(); } catch (e) {}
FuzzerInjectionPoint(35);
    v13[65536] = v13;
FuzzerInjectionPoint(36);
    const v24 = new Map();
FuzzerInjectionPoint(37);
    v24.set();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f2();
FuzzerInjectionPoint(40);
f2(-4294967295);
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(42);
f2(-11);