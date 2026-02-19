
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [2,16,-8,0,3,-10,165397064];
FuzzerInjectionPoint(3);
const v2 = [-6,1740790832,-268435456,-4096,1000,65537,9007199254740991,1024,64];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = {};
FuzzerInjectionPoint(6);
    const v7 = new Int32Array();
FuzzerInjectionPoint(7);
    v7.set(286462.6141604115);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(10);
const v9 = [15,5,15450,4402,128,268435441,256,0,-47423];
FuzzerInjectionPoint(11);
try { v9.flat(); } catch (e) {}
FuzzerInjectionPoint(12);
class C11 {

    static 0 = v0;

    p(a13, a14) {
FuzzerInjectionPoint(15);
        v1[3174076014];
FuzzerInjectionPoint(16);
        function f16() {
FuzzerInjectionPoint(17);
            return a14;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return v9;
FuzzerInjectionPoint(20);
    }

    3 = v1;

    constructor(a18) {
FuzzerInjectionPoint(23);
        try { this.propertyIsEnumerable(v1); } catch (e) {}
FuzzerInjectionPoint(24);
        a18[8] = a18;
FuzzerInjectionPoint(25);
        v2[4294967295] = v0;
FuzzerInjectionPoint(26);
        function F20(a22, a23) {
FuzzerInjectionPoint(27);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
            a22[4294967295] = a22;
FuzzerInjectionPoint(29);
            this.f = a18;
FuzzerInjectionPoint(30);
            this.b = v0;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        new F20(v2, a18);
FuzzerInjectionPoint(33);
        new F20(v1, a18);
FuzzerInjectionPoint(34);
        new F20(v2, v2);
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
const v27 = new C11(v2);
FuzzerInjectionPoint(38);
const v28 = new C11(v2);
FuzzerInjectionPoint(39);
new C11(v9);
FuzzerInjectionPoint(40);
try { new Float64Array(v27, v28, v27); } catch (e) {}
FuzzerInjectionPoint(41);
const v33 = new Float64Array(1266);

v33[840] = v33;

try { new Int8Array(v28, v28, 10); } catch (e) {}
FuzzerInjectionPoint(44);
const v37 = new Int8Array(10);

99 - 99;

try { new BigUint64Array(Int8Array, v37, v0); } catch (e) {}
FuzzerInjectionPoint(47);
new BigUint64Array(99);

const v43 = [255,8,-4,1,1318086974];

for (let v44 = 0; v44 < 100; v44++) {

    const v70 = {

        valueOf() {

            const v46 = this?.valueOf;

            try { new v46(); } catch (e) {}

            const v49 = ("dNd")?.split;

            try { new v49(v27, "dNd"); } catch (e) {}
FuzzerInjectionPoint(56);
            %OptimizeMaglevOnNextCall(v44);
FuzzerInjectionPoint(57);
            const v55 = {

                p(a52, a53) {

                    let v54 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(60);
                    return v54;

                },

            };

            const t11 = "dNd";

            t11[2699094064] -= v43;
FuzzerInjectionPoint(65);
            function F56() {

                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(67);
            }
FuzzerInjectionPoint(68);
            class C58 extends F56 {

                static #h;

            }

            try { new C58(); } catch (e) {}

            const v60 = [4294967297,1,9007199254740992,10,268435456,526699605];

            const v61 = [840523928,1,127,1465286919,35559,372682955,-2061987146,4294967295,256,129];

            function f62(a63, a64, a65, a66) {
FuzzerInjectionPoint(75);
                try { a64.toReversed(); } catch (e) {}
FuzzerInjectionPoint(76);
                a65 ?? a65;

                a64.g = a64;
FuzzerInjectionPoint(78);
                return v60;

            }

            f62(v61, v61);
FuzzerInjectionPoint(81);
            return v43;
FuzzerInjectionPoint(82);
        },

    };

    const v71 = v70.valueOf(v44);
FuzzerInjectionPoint(85);
    try { v71.reduceRight(v44); } catch (e) {}

}