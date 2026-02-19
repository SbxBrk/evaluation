
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
/a\S/mudg;
FuzzerInjectionPoint(5);
/a{0,1}?(?!(a))\1/mvgiy.lastIndex;
FuzzerInjectionPoint(6);
/QL(a)\1([^123]ab|c)/vgi;
FuzzerInjectionPoint(7);
const v5 = f0();
FuzzerInjectionPoint(8);
v5[2076] = v5;
FuzzerInjectionPoint(9);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(10);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v21 = new BigInt64Array();
FuzzerInjectionPoint(14);
let v23 = 0;
FuzzerInjectionPoint(15);
v23++;
FuzzerInjectionPoint(16);
const v26 = new Int32Array();
FuzzerInjectionPoint(17);
function f27(a28, a29, a30) {
FuzzerInjectionPoint(18);
    a28 ?? a28;
FuzzerInjectionPoint(19);
    a29 ?? a29;
FuzzerInjectionPoint(20);
    a30 ?? a30;
FuzzerInjectionPoint(21);
    const v40 = {

        [a28](a35, a36) {
FuzzerInjectionPoint(23);
        },

        p(a38, a39) {
FuzzerInjectionPoint(25);
            return a30;
FuzzerInjectionPoint(26);
        },

        f: a29,

        [4]: a30,

        __proto__: v21,

        d: a30,

        ...v26,

        b: a29,

        10000: 85,

        10: 1172,

        [v23]: 1172,

        c: Int32Array,

    };
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f27.g = f27;
FuzzerInjectionPoint(40);
f27();
FuzzerInjectionPoint(41);
f27(BigUint64Array);
FuzzerInjectionPoint(42);
class C43 {

}
FuzzerInjectionPoint(44);
const v45 = new Date();
FuzzerInjectionPoint(45);
v45.setUTCSeconds();
FuzzerInjectionPoint(46);
%OptimizeFunctionOnNextCall(f27);
FuzzerInjectionPoint(47);
f27();
FuzzerInjectionPoint(48);
const v48 = {};