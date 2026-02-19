
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v13 = {

        set a(a6) {
FuzzerInjectionPoint(4);
        },

        toString(a8, a9) {
FuzzerInjectionPoint(6);
            return -4294967295;
FuzzerInjectionPoint(7);
        },

        [-4294967295](a11) {
FuzzerInjectionPoint(9);
        },

        get b() {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    function f14() {
FuzzerInjectionPoint(15);
        return f14;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    class C15 {

        static get f() {
FuzzerInjectionPoint(19);
        }

        [3567];

    }
FuzzerInjectionPoint(22);
    const v17 = new C15();
FuzzerInjectionPoint(23);
    v17[9223372036854775807n] = Set;
FuzzerInjectionPoint(24);
    function f19() {
FuzzerInjectionPoint(25);
        return -4294967295;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f20(a21) {
FuzzerInjectionPoint(28);
        f20.length = f20;
FuzzerInjectionPoint(29);
        return -4294967295;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    Object.defineProperty(v13, 65536, { enumerable: true, get: f19, set: f20 });
FuzzerInjectionPoint(32);
    class C24 {

        m(a26, a27) {
FuzzerInjectionPoint(34);
            super[a27] = a27;
FuzzerInjectionPoint(35);
        }

        ["3"] = -5.0;

        #a;

    }
FuzzerInjectionPoint(39);
    v13.f = v13;
FuzzerInjectionPoint(40);
    class C28 {

        static {
FuzzerInjectionPoint(42);
            function f30(a31) {
FuzzerInjectionPoint(43);
                return C28;
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
        }

    }
FuzzerInjectionPoint(47);
    v13[65536] = v13;
FuzzerInjectionPoint(48);
    const v33 = new Map();
FuzzerInjectionPoint(49);
    return v33;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f3();
FuzzerInjectionPoint(52);
f3();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(54);
f3();