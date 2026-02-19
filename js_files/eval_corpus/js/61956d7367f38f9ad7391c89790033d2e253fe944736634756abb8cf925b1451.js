
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = -2596, i7 = -19977;

        (() => {
FuzzerInjectionPoint(4);
            const v9 = (i7 % i7) / i6;
FuzzerInjectionPoint(5);
            v9 ** v9;
FuzzerInjectionPoint(6);
            return v9;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
const v17 = [-542169.4367091643,0.40192464720737264,-4.0,Infinity,-8.290443875319019e+307,-5.0,-3.429626570552921];
FuzzerInjectionPoint(16);
v17[Symbol.toPrimitive] = v15;
FuzzerInjectionPoint(17);
function F20(a22, a23, a24, a25) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    a22[0] = a22;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F20(v17);
FuzzerInjectionPoint(22);
try { new BigInt64Array(v17); } catch (e) {}