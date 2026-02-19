
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-11311];
FuzzerInjectionPoint(2);
const v6 = {};
FuzzerInjectionPoint(3);
[268435456,-1504896946,6,512];
FuzzerInjectionPoint(4);
try { ("getUint32").blink(); } catch (e) {}
FuzzerInjectionPoint(5);
const v14 = new Set();
FuzzerInjectionPoint(6);
function f15() {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v14.delete();
FuzzerInjectionPoint(9);
    } catch(e17) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    let [v18] = v14;
FuzzerInjectionPoint(12);
    const v19 = v18 ?? v18;
FuzzerInjectionPoint(13);
    v19 ?? v19;
FuzzerInjectionPoint(14);
    const v65 = {

        p(a22, a23) {
FuzzerInjectionPoint(16);
            a23 & a23;
FuzzerInjectionPoint(17);
            const v25 = a22.constructor;
FuzzerInjectionPoint(18);
            try { new v25(v19); } catch (e) {}
FuzzerInjectionPoint(19);
            v25.prototype = v25;
FuzzerInjectionPoint(20);
            a23--;
FuzzerInjectionPoint(21);
            function f29() {
FuzzerInjectionPoint(22);
                let v30 = -163530867;
FuzzerInjectionPoint(23);
                const v31 = v30++;
FuzzerInjectionPoint(24);
                v31 > v31;
FuzzerInjectionPoint(25);
                function f33(a34) {
FuzzerInjectionPoint(26);
                    const v35 = { a: v30 };
FuzzerInjectionPoint(27);
                }
FuzzerInjectionPoint(28);
                try { f33(); } catch (e) {}
FuzzerInjectionPoint(29);
                f33();
FuzzerInjectionPoint(30);
                return Int32Array;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            f29();
FuzzerInjectionPoint(33);
            const v39 = f29();
FuzzerInjectionPoint(34);
            const v40 = a23[0];
FuzzerInjectionPoint(35);
            v40 ?? v40;
FuzzerInjectionPoint(36);
            v40 ?? v40;
FuzzerInjectionPoint(37);
            v40 ?? v40;
FuzzerInjectionPoint(38);
            let v44 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(39);
            const v45 = v44.__defineSetter__;
FuzzerInjectionPoint(40);
            try { v45(v39, 12); } catch (e) {}
FuzzerInjectionPoint(41);
            function f47() {
FuzzerInjectionPoint(42);
                [536870912,4];
FuzzerInjectionPoint(43);
                for (let [i52, i53] = (() => {
FuzzerInjectionPoint(44);
                        10 | 10;
FuzzerInjectionPoint(45);
                        return [0, 10];
FuzzerInjectionPoint(46);
                    })();

                    (() => {
FuzzerInjectionPoint(48);
                        i53 % i53;
FuzzerInjectionPoint(49);
                        const v55 = i52 !== i52;
FuzzerInjectionPoint(50);
                        v55 && v55;
FuzzerInjectionPoint(51);
                        return i52;
FuzzerInjectionPoint(52);
                    })();

                    ) {
FuzzerInjectionPoint(54);
                }
FuzzerInjectionPoint(55);
            }
FuzzerInjectionPoint(56);
            f47();
FuzzerInjectionPoint(57);
            v3["keys"]();
FuzzerInjectionPoint(58);
            try { v44.valueOf(); } catch (e) {}
FuzzerInjectionPoint(59);
            return v44;
FuzzerInjectionPoint(60);
        },

    };
FuzzerInjectionPoint(62);
    let v66;
FuzzerInjectionPoint(63);
    try { v66 = v65.p(f15); } catch (e) {}
FuzzerInjectionPoint(64);
    try { v66.valueOf(); } catch (e) {}
FuzzerInjectionPoint(65);
    try { v66.valueOf(); } catch (e) {}
FuzzerInjectionPoint(66);
    const v70 = v65["p"]("p", "p");
FuzzerInjectionPoint(67);
    const v71 = v70.valueOf();
FuzzerInjectionPoint(68);
    v71 ^ v71;
FuzzerInjectionPoint(69);
    let v73;
FuzzerInjectionPoint(70);
    try { v73 = v70.valueOf(); } catch (e) {}
FuzzerInjectionPoint(71);
    v73++;
FuzzerInjectionPoint(72);
    const v80 = {

        get f() {
FuzzerInjectionPoint(74);
        },

        set a(a77) {
FuzzerInjectionPoint(76);
            eval();
FuzzerInjectionPoint(77);
        },

    };
FuzzerInjectionPoint(79);
    return f15;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
const v81 = f15();
FuzzerInjectionPoint(82);
f15();
FuzzerInjectionPoint(83);
const v83 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(84);
function f84(a85, a86) {
FuzzerInjectionPoint(85);
    %OptimizeFunctionOnNextCall(v81);
FuzzerInjectionPoint(86);
    v81();
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
v83.toString = f84;
FuzzerInjectionPoint(89);
class C88 extends Set {

    [v83] = v83;

}
FuzzerInjectionPoint(92);
function f89(a90) {
FuzzerInjectionPoint(93);
}