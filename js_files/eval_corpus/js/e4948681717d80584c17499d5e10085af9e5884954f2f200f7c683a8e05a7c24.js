
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v3 = 4;
FuzzerInjectionPoint(3);
v3--;
FuzzerInjectionPoint(4);
const v6 = new Int32Array();
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    a8 ?? a8;
FuzzerInjectionPoint(7);
    a10 ?? a10;
FuzzerInjectionPoint(8);
    a8 >> a8;
FuzzerInjectionPoint(9);
    a9 / a9;
FuzzerInjectionPoint(10);
    a8 <= a8;
FuzzerInjectionPoint(11);
    a10--;
FuzzerInjectionPoint(12);
    const v20 = {

        [a8](a18, a19) {
FuzzerInjectionPoint(14);
        },

        f: a9,

        [v3]: a10,

        __proto__: v2,

        d: a10,

        ...v6,

    };
FuzzerInjectionPoint(21);
    v20[3];
FuzzerInjectionPoint(22);
    return v20;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f7(f7, v6, v2);
FuzzerInjectionPoint(25);
f7(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(27);
f7(v6, v2, Int32Array);