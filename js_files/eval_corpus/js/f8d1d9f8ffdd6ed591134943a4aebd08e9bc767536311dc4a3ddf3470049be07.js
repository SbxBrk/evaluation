
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = Math.fround(5429);
FuzzerInjectionPoint(3);
    const v5 = v4 + v4;
FuzzerInjectionPoint(4);
    -Uint32Array;
FuzzerInjectionPoint(5);
    let v9 = "bigint";
FuzzerInjectionPoint(6);
    function f12(a13) {
FuzzerInjectionPoint(7);
        const v14 = a13 - a13;
FuzzerInjectionPoint(8);
        v14 - v14;
FuzzerInjectionPoint(9);
        const v25 = {

            3: a13,

            ..."eTr",

            __proto__: a13,

            g: "pop",

            valueOf(a17, a18) {
FuzzerInjectionPoint(15);
                super.a;
FuzzerInjectionPoint(16);
                %VerifyType(a13);
FuzzerInjectionPoint(17);
                return a18;
FuzzerInjectionPoint(18);
            },

            e: v9,

            o(a21, a22) {
FuzzerInjectionPoint(21);
                return f0;
FuzzerInjectionPoint(22);
            },

            [255](a24) {
FuzzerInjectionPoint(24);
                v9 &= v9;
FuzzerInjectionPoint(25);
            },

            c: "pop",

            f: "pop",

            b: v9,

        };
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    f12(f12);
FuzzerInjectionPoint(32);
    f12();
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(34);
    const v28 = Math.exp(-268435456);
FuzzerInjectionPoint(35);
    v28 & v28;
FuzzerInjectionPoint(36);
    -256n >> -256n;
FuzzerInjectionPoint(37);
    return v5;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f0();
FuzzerInjectionPoint(40);
f0();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(42);
f0();