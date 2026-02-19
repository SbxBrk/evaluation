
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(2);
const v1 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(3);
const v4 = [1073741824,-536870912];
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    const v10 = {

        f: a7,

        a: v0,

        512: Int32Array,

        type: "-530624242",

        arguments: v4,

        [-4294967295](a9) {
FuzzerInjectionPoint(12);
        },

        a: v1,

    };
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6(-4294967295);
FuzzerInjectionPoint(18);
f6(Int32Array);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(20);
f6("-530624242");