
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(85);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(1172);
FuzzerInjectionPoint(3);
let v7 = 0;
FuzzerInjectionPoint(4);
while (v7 < 9) {
FuzzerInjectionPoint(5);
    v7++;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v12 = new Int32Array(4);
FuzzerInjectionPoint(8);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(9);
    const v20 = {

        [a14](a18, a19) {
FuzzerInjectionPoint(11);
            return v12;
FuzzerInjectionPoint(12);
        },

        f: a15,

        [4]: a16,

        __proto__: v5,

        d: a16,

        ...v12,

    };
FuzzerInjectionPoint(19);
    return v20;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f13(4, 85, 1172);
FuzzerInjectionPoint(22);
f13(1172, 85, 85);
FuzzerInjectionPoint(23);
f13(4, 1172, 85);
FuzzerInjectionPoint(24);
f13(v7, "23967842", v5);
FuzzerInjectionPoint(25);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(26);
%PrepareFunctionForOptimization(f13);
FuzzerInjectionPoint(27);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(29);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(30);
const v30 = [5,-19444,43925,10,-7211];
FuzzerInjectionPoint(31);
-511292998 >> -511292998;
FuzzerInjectionPoint(32);
const v34 = constructor();
FuzzerInjectionPoint(33);
const t32 = v34.load;
FuzzerInjectionPoint(34);
const v36 = t32();
FuzzerInjectionPoint(35);
function F37() {
FuzzerInjectionPoint(36);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
    function f39(a40) {
FuzzerInjectionPoint(38);
        return v34;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f39 });
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v41 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(43);
try { v36(v30); } catch (e) {}
FuzzerInjectionPoint(44);
let [...v43] = v30;
FuzzerInjectionPoint(45);
const v44 = { ...v41 };
FuzzerInjectionPoint(46);
"boolean" | "23967842";