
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
const v9 = [13];
FuzzerInjectionPoint(11);
class C10 {

    static 0 = v0;

    p(a12, a13) {
FuzzerInjectionPoint(14);
        v1[3174076014];
FuzzerInjectionPoint(15);
        function f15() {
FuzzerInjectionPoint(16);
            return a13;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return v9;
FuzzerInjectionPoint(19);
    }

    3 = v1;

    constructor(a17) {
FuzzerInjectionPoint(22);
        v2[4294967295] = v0;
FuzzerInjectionPoint(23);
        function F18(a20, a21) {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
            this.f = a17;
FuzzerInjectionPoint(26);
            this.b = v0;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        new F18(v2, a17);
FuzzerInjectionPoint(29);
        new F18(v1, a17);
FuzzerInjectionPoint(30);
        new F18(v2, v2);
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
new C10(v2);
FuzzerInjectionPoint(34);
new C10(v2);
FuzzerInjectionPoint(35);
new C10(v9);
FuzzerInjectionPoint(36);
new Float64Array(1266);
FuzzerInjectionPoint(37);
new Int8Array(10);
FuzzerInjectionPoint(38);
new BigUint64Array(99);
FuzzerInjectionPoint(39);
const v37 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(40);
for (let v38 = 0; v38 < 100; v38++) {
FuzzerInjectionPoint(41);
    const v57 = {

        valueOf() {
FuzzerInjectionPoint(43);
            %OptimizeMaglevOnNextCall(v38);
FuzzerInjectionPoint(44);
            const v45 = {

                p(a42, a43) {
FuzzerInjectionPoint(46);
                    let v44 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(47);
                    return v44;
FuzzerInjectionPoint(48);
                },

            };
FuzzerInjectionPoint(50);
            const t7 = "dNd";
FuzzerInjectionPoint(51);
            t7[2699094064] -= v37;
FuzzerInjectionPoint(52);
            function F46() {
FuzzerInjectionPoint(53);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
            }
FuzzerInjectionPoint(55);
            class C48 extends F46 {

                static #h;

            }
FuzzerInjectionPoint(58);
            const v49 = [4294967297,1,9007199254740992,10,268435456,526699605];
FuzzerInjectionPoint(59);
            const v50 = [840523928,1,127,1465286919,35559,372682955,-2061987146,4294967295,256,129];
FuzzerInjectionPoint(60);
            function f51(a52, a53, a54, a55) {
FuzzerInjectionPoint(61);
                a53.g = a53;
FuzzerInjectionPoint(62);
                return v49;
FuzzerInjectionPoint(63);
            }
FuzzerInjectionPoint(64);
            f51(v50, v50);
FuzzerInjectionPoint(65);
            return v37;
FuzzerInjectionPoint(66);
        },

    };
FuzzerInjectionPoint(68);
    v57.valueOf(v38);
FuzzerInjectionPoint(69);
}