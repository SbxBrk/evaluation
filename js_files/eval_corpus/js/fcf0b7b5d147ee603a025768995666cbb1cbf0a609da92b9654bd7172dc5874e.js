
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array();
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = v4.slice(); } catch (e) {}
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    const v7 = [536870912,4];
FuzzerInjectionPoint(8);
    for (let [i13, i14] = (() => {
FuzzerInjectionPoint(9);
            try {
FuzzerInjectionPoint(10);
                v4.with(-1579, C1);
FuzzerInjectionPoint(11);
            } catch(e11) {
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            -BigInt64Array;
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        (() => {
FuzzerInjectionPoint(17);
            i14 + 128;
FuzzerInjectionPoint(18);
            i14 + i14;
FuzzerInjectionPoint(19);
            const v17 = i13 + i13;
FuzzerInjectionPoint(20);
            v17 || v17;
FuzzerInjectionPoint(21);
            return i13;
FuzzerInjectionPoint(22);
        })();

        ) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v23 = v7[7];
FuzzerInjectionPoint(26);
    const v24 = v23 ?? v23;
FuzzerInjectionPoint(27);
    v24 ?? v24;
FuzzerInjectionPoint(28);
    function f26() {
FuzzerInjectionPoint(29);
        return f26;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v28 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(32);
    ([-6,536870889]).concat();
FuzzerInjectionPoint(33);
    class C32 {

        static #p(a34, a35, a36) {
FuzzerInjectionPoint(35);
        }

        #n(a38, a39, a40, a41) {
FuzzerInjectionPoint(37);
            const t36 = "A";
FuzzerInjectionPoint(38);
            t36(v28);
FuzzerInjectionPoint(39);
            f26();
FuzzerInjectionPoint(40);
            C32();
FuzzerInjectionPoint(41);
        }

    }
FuzzerInjectionPoint(43);
    try { C32.apply(null, C32); } catch (e) {}
FuzzerInjectionPoint(44);
    new C32();
FuzzerInjectionPoint(45);
    const v47 = C1.__defineSetter__;
FuzzerInjectionPoint(46);
    try { v47(); } catch (e) {}
FuzzerInjectionPoint(47);
    const v49 = new C32();
FuzzerInjectionPoint(48);
    const v50 = v49?.constructor;
FuzzerInjectionPoint(49);
    let v51;
FuzzerInjectionPoint(50);
    try { v51 = new v50(); } catch (e) {}
FuzzerInjectionPoint(51);
    new C32();
FuzzerInjectionPoint(52);
    const v53 = [-865879.4747004735];
FuzzerInjectionPoint(53);
    try { v5.flat(); } catch (e) {}
FuzzerInjectionPoint(54);
    new Uint32Array();
FuzzerInjectionPoint(55);
    function f57() {
FuzzerInjectionPoint(56);
        const v58 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(57);
        v58 >= v58;
FuzzerInjectionPoint(58);
        for (let v60 = 0; v60 < 5; v60++) {
FuzzerInjectionPoint(59);
            v60 - v60;
FuzzerInjectionPoint(60);
            let v62 = v51[v60];
FuzzerInjectionPoint(61);
            v62++;
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
        const v66 = {

            ...v53,

            set b(a65) {
FuzzerInjectionPoint(66);
            },

        };
FuzzerInjectionPoint(68);
        v66[0] = v66;
FuzzerInjectionPoint(69);
        return -1579;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    f57();
FuzzerInjectionPoint(72);
    f57();
FuzzerInjectionPoint(73);
    return f6;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f6();
FuzzerInjectionPoint(76);
const v70 = f6();
FuzzerInjectionPoint(77);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(78);
v70();