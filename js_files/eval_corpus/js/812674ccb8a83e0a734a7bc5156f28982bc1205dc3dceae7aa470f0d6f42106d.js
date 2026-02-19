
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

}
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    const v10 = {

        ["4"](a9) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v11 = [1000.0,-1000.0];
FuzzerInjectionPoint(9);
    Object.defineProperty(v11, "g", { writable: true, configurable: true, enumerable: true, value: v11 });
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
    for (let i13 = 0; i13 < 9; i13++) {
FuzzerInjectionPoint(12);
        C4[9] = Float32Array;
FuzzerInjectionPoint(13);
        for (let v19 = 0; v19 < 50; v19++) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    class C20 {

        #n(a22, a23) {
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new Float32Array(C20, a7);
FuzzerInjectionPoint(21);
    function f27(a28) {
FuzzerInjectionPoint(22);
        const v38 = {

            3: a28,

            ..."a",

            g: "pop",

            valueOf(a30, a31) {
FuzzerInjectionPoint(27);
                super.a;
FuzzerInjectionPoint(28);
                %VerifyType(a28);
FuzzerInjectionPoint(29);
            },

            o(a34, a35) {
FuzzerInjectionPoint(31);
            },

            [255](a37) {
FuzzerInjectionPoint(33);
            },

            c: "pop",

            f: "pop",

        };
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    const v39 = f27();
FuzzerInjectionPoint(39);
    f27(Math);
FuzzerInjectionPoint(40);
    f27();
FuzzerInjectionPoint(41);
    const v42 = new Float32Array();
FuzzerInjectionPoint(42);
    v42[1073741824] = Uint16Array;
FuzzerInjectionPoint(43);
    return v39;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f6();
FuzzerInjectionPoint(46);
f6(Float32Array);
FuzzerInjectionPoint(47);
f6();