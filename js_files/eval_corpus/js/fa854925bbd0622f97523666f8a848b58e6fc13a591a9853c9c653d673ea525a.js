
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v11 = {

        set a(a4) {
FuzzerInjectionPoint(4);
        },

        toString(a6, a7) {
FuzzerInjectionPoint(6);
        },

        [-4294967295](a9) {
FuzzerInjectionPoint(8);
        },

        get b() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    function f12() {
FuzzerInjectionPoint(14);
        return -4294967295;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f13(a14) {
FuzzerInjectionPoint(17);
        f13.length = f13;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    Object.defineProperty(v11, 65536, { enumerable: true, get: f12, set: f13 });
FuzzerInjectionPoint(20);
    v11.f = v11;
FuzzerInjectionPoint(21);
    class C15 {

        static {
FuzzerInjectionPoint(23);
            function f17() {
FuzzerInjectionPoint(24);
                return f17;
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            function f18(a19) {
FuzzerInjectionPoint(27);
                return C15;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            Object.defineProperty(this, -2, { enumerable: true, get: f17, set: f18 });
FuzzerInjectionPoint(30);
        }

    }
FuzzerInjectionPoint(32);
    v11[65536] = v11;
FuzzerInjectionPoint(33);
    new Map();
FuzzerInjectionPoint(34);
    return v11;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f1(f1());
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(38);
f1();