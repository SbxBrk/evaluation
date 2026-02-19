
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "bigint";
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    a6.caller;
FuzzerInjectionPoint(4);
    const v8 = Uint16Array - a6;
FuzzerInjectionPoint(5);
    const v9 = v8 - v8;
FuzzerInjectionPoint(6);
    const v19 = {

        3: a6,

        ...f5,

        __proto__: a6,

        g: v1,

        valueOf(a11, a12) {
FuzzerInjectionPoint(12);
            super.a;
FuzzerInjectionPoint(13);
            %VerifyType(a6);
FuzzerInjectionPoint(14);
            return f5;
FuzzerInjectionPoint(15);
        },

        e: v1,

        o(a15, a16) {
FuzzerInjectionPoint(18);
            return this;
FuzzerInjectionPoint(19);
        },

        [255](a18) {
FuzzerInjectionPoint(21);
            v1 &= a18;
FuzzerInjectionPoint(22);
        },

        c: "pop",

        b: v1,

    };
FuzzerInjectionPoint(26);
    v19.f = v19;
FuzzerInjectionPoint(27);
    return v9;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f5(f5);
FuzzerInjectionPoint(30);
f5(Math);
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(32);
f5(v1);