
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
const v1 = [-316759562,-754184655,268435439,4294967296];
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    const v13 = {

        b: v1,

        f: v0,

        c: a7,

        [Math]: a7,

        o(a9, a10) {
FuzzerInjectionPoint(10);
            return v0;
FuzzerInjectionPoint(11);
        },

        [255](a12) {
FuzzerInjectionPoint(13);
        },

        c: "pop",

        b: "bigint",

    };
FuzzerInjectionPoint(17);
    v13.f = v13;
FuzzerInjectionPoint(18);
    return a7;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f6("bigint");
FuzzerInjectionPoint(21);
f6(v0);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(23);
f6(v14);