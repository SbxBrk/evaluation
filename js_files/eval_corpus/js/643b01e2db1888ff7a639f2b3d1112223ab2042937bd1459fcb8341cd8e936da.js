
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = /a\S/mudg;
FuzzerInjectionPoint(4);
/a{0,1}?(?!(a))\1/mvgiy;
FuzzerInjectionPoint(5);
const v5 = /QL(a)\1([^123]ab|c)/vgi;
FuzzerInjectionPoint(6);
v5[5] = -763100125n;
FuzzerInjectionPoint(7);
f0();

gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(9);
function F16(a18, a19, a20) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.c = a19;

}
FuzzerInjectionPoint(13);
new F16(v3);
FuzzerInjectionPoint(14);
new F16(v5, v3, -763100125n);
FuzzerInjectionPoint(15);
new BigUint64Array();
FuzzerInjectionPoint(16);
const v28 = new BigInt64Array();
FuzzerInjectionPoint(17);
function f32(a33, a34, a35) {
FuzzerInjectionPoint(18);
    const v42 = {

        [a33](a37, a38) {

        },

        p(a40, a41) {
FuzzerInjectionPoint(22);
        },

        [4]: a35,

        __proto__: v28,

    };
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f32();
FuzzerInjectionPoint(28);
%PrepareFunctionForOptimization(f32);

class C44 {

}

%OptimizeFunctionOnNextCall(f32);
FuzzerInjectionPoint(32);
f32();