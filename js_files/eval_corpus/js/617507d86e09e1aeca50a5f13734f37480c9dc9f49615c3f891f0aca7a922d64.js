
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = -2596, i7 = -19977;

        (() => {
FuzzerInjectionPoint(4);
            function f8() {
FuzzerInjectionPoint(5);
            }
FuzzerInjectionPoint(6);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
                try { i7(v9, v9, v9, v9, ...f8); } catch (e) {}
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return i7 % i7;
FuzzerInjectionPoint(10);
        })();

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
const v18 = [-542169.4367091643,0.40192464720737264,-4.0,Infinity,-8.290443875319019e+307,-5.0,-3.429626570552921];
FuzzerInjectionPoint(19);
v18[Symbol.toPrimitive] = v16;
FuzzerInjectionPoint(20);
function F21(a23, a24, a25, a26) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    a23[0] = a23;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F21(v18);
FuzzerInjectionPoint(25);
try { new BigInt64Array(v18); } catch (e) {}