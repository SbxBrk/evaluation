
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(85);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(3);
let v7 = 0;
FuzzerInjectionPoint(4);
v7 < 9;
FuzzerInjectionPoint(5);
v7++;
FuzzerInjectionPoint(6);
const v12 = new Int32Array();
FuzzerInjectionPoint(7);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(8);
    const v21 = {

        [a14](a18, a19) {
FuzzerInjectionPoint(10);
            BigInt64Array();
FuzzerInjectionPoint(11);
            return v12;
FuzzerInjectionPoint(12);
        },

        f: a15,

        [4]: a16,

        __proto__: v5,

        d: a16,

        ...v12,

        b: a15,

        10000: 85,

        10: 1172,

        [v7]: 1172,

        c: Int32Array,

    };
FuzzerInjectionPoint(24);
    return v21;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f13();
FuzzerInjectionPoint(27);
f13();
FuzzerInjectionPoint(28);
f13();
FuzzerInjectionPoint(29);
f13(BigUint64Array);
FuzzerInjectionPoint(30);
%PrepareFunctionForOptimization(f13);
FuzzerInjectionPoint(31);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(32);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(33);
class C29 {

}
FuzzerInjectionPoint(35);
const v32 = new Date();
FuzzerInjectionPoint(36);
v32.setFullYear("IQpF4", C29, C29);
FuzzerInjectionPoint(37);
v32.setUTCSeconds();
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(39);
f13(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(40);
const v37 = [5,-19444,43925,10,-7211];
FuzzerInjectionPoint(41);
-511292998 >> -511292998;
FuzzerInjectionPoint(42);
const v41 = constructor();
FuzzerInjectionPoint(43);
const v42 = v41.load;
FuzzerInjectionPoint(44);
function F43() {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
    function f45(a46) {
FuzzerInjectionPoint(47);
        return v41;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f45 });
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v47 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(52);
try { v42(v37); } catch (e) {}
FuzzerInjectionPoint(53);
let [...v49] = v37;
FuzzerInjectionPoint(54);
const v50 = { ...v47 };
FuzzerInjectionPoint(55);
"boolean" | "23967842";