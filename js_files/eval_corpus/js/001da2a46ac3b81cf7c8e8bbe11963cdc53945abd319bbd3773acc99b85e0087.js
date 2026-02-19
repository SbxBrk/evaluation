
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v5 = 0;
FuzzerInjectionPoint(2);
v5--;
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    const v19 = {

        [a8](a12, a13) {
FuzzerInjectionPoint(6);
        },

        f: v5,

        p(a15, a16) {
FuzzerInjectionPoint(9);
            return Float32Array;
FuzzerInjectionPoint(10);
        },

        g: 85,

        h: Float32Array,

        [v5]: 257,

        maxByteLength: 85,

        [9007199254740991](a18) {
FuzzerInjectionPoint(16);
        },

        type: "name",

        a: Float32Array,

    };
FuzzerInjectionPoint(20);
    v19.includes = a10;
FuzzerInjectionPoint(21);
    try { v19.includes(9007199254740991, a9); } catch (e) {}
FuzzerInjectionPoint(22);
    return 9007199254740991;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f7(Float32Array, 9007199254740991, 257);
FuzzerInjectionPoint(25);
f7();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(27);
f7();