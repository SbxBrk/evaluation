
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9007199254740992;
FuzzerInjectionPoint(2);
class C4 extends Array {

}
FuzzerInjectionPoint(4);
new C4(Array, Array, 6);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    16n >> 16n;
FuzzerInjectionPoint(7);
    let v12 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
    let v13;
FuzzerInjectionPoint(9);
    try { v13 = v12.grow(); } catch (e) {}
FuzzerInjectionPoint(10);
    v13 ?? v13;
FuzzerInjectionPoint(11);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(12);
        for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(13);
            const v21 = "p" + v19;
FuzzerInjectionPoint(14);
            v21[1] = v21;
FuzzerInjectionPoint(15);
            v0 -= v21;
FuzzerInjectionPoint(16);
            try { a18.n("p"); } catch (e) {}
FuzzerInjectionPoint(17);
            class C23 {

            }
FuzzerInjectionPoint(19);
            const v28 = {

                [C23](a25, a26, a27) {
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f15(a8, f6, f6);
FuzzerInjectionPoint(26);
    new Uint32Array();
FuzzerInjectionPoint(27);
    const v33 = new Set();
FuzzerInjectionPoint(28);
    function f34() {
FuzzerInjectionPoint(29);
        try {
FuzzerInjectionPoint(30);
            v33.delete();
FuzzerInjectionPoint(31);
            const v38 = new Uint8Array();
FuzzerInjectionPoint(32);
            for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(33);
                v38[3083 % v39];
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
        } catch(e42) {
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        let [v43] = v33;
FuzzerInjectionPoint(38);
        const v47 = {

            p(a45, a46) {
FuzzerInjectionPoint(40);
            },

        };
FuzzerInjectionPoint(42);
        const v49 = v47["p"]();
FuzzerInjectionPoint(43);
        try { v49.valueOf(); } catch (e) {}
FuzzerInjectionPoint(44);
        class C51 {

        }
FuzzerInjectionPoint(46);
        try { C51(); } catch (e) {}
FuzzerInjectionPoint(47);
        return f34;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    f34();
FuzzerInjectionPoint(50);
    f15();
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f6(f6, f6);
FuzzerInjectionPoint(53);
f6();
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(55);
f6();