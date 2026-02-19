
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-2.2250738585072014e-308,-2.0,856599.4996975635,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v2 = [4.0,3.0032496596773175e+307,-1000.0,4.0,2.2250738585072014e-308];
FuzzerInjectionPoint(3);
const v7 = new Int32Array(v2, 4);
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    a9 === a9;
FuzzerInjectionPoint(6);
    a11 == a11;
FuzzerInjectionPoint(7);
    const v17 = {

        [Set](a15, a16) {
FuzzerInjectionPoint(9);
        },

        f: a10,

        [4]: a11,

        __proto__: BigInt64Array,

        d: a11,

        ...v7,

    };
FuzzerInjectionPoint(16);
    return v17;
FuzzerInjectionPoint(17);
}

f8(v0, v2, 0);

f8();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();