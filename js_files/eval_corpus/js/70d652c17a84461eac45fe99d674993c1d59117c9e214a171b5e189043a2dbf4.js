
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new BigInt64Array();
FuzzerInjectionPoint(5);
let v7 = 4;
FuzzerInjectionPoint(6);
v7--;
FuzzerInjectionPoint(7);
const v10 = new Int32Array();
FuzzerInjectionPoint(8);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(9);
    a12 >> a12;
FuzzerInjectionPoint(10);
    a13 / a13;
FuzzerInjectionPoint(11);
    a12 <= a12;
FuzzerInjectionPoint(12);
    a14--;
FuzzerInjectionPoint(13);
    const v22 = {

        [a12](a20, a21) {
FuzzerInjectionPoint(15);
        },

        f: a13,

        [v7]: a14,

        __proto__: v6,

        d: a14,

        ...v10,

    };
FuzzerInjectionPoint(22);
    return v22;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f11();
FuzzerInjectionPoint(25);
f11(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(27);
f11();
FuzzerInjectionPoint(28);
const v27 = new Float32Array(F0);
FuzzerInjectionPoint(29);
v27.toLocaleString();