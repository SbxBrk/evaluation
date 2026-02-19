
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v6 = {

        [-4294967295](a4) {
FuzzerInjectionPoint(4);
        },

        get b() {
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    function f7() {
FuzzerInjectionPoint(10);
        return -4294967295;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f8(a9) {
FuzzerInjectionPoint(13);
        return a9 = a2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Object.defineProperty(v6, 65536, { enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(16);
    class C10 {

    }
FuzzerInjectionPoint(18);
    function f11() {
FuzzerInjectionPoint(19);
        const v21 = {

            o(a16, a17) {
FuzzerInjectionPoint(21);
                return C10;
FuzzerInjectionPoint(22);
            },

            __proto__: "resizable",

            10: "resizable",

            f: -268435456,

            ..."resizable",

            [f11](a19, a20) {
FuzzerInjectionPoint(28);
            },

            [f11]: -268435456,

            e: -6,

        };
FuzzerInjectionPoint(32);
        return a2;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f11();
FuzzerInjectionPoint(35);
    f11[f11] = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(36);
    v6.f = v6;
FuzzerInjectionPoint(37);
    v6[65536] = v6;
FuzzerInjectionPoint(38);
    return -4294967295;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v24 = f1();
FuzzerInjectionPoint(41);
f1(v24);
FuzzerInjectionPoint(42);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(43);
f1(v24);