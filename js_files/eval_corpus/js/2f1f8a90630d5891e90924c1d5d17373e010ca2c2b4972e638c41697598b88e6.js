
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-2147483648,-8,-16,65536,-65537,-1024,6,129];
FuzzerInjectionPoint(2);
const v1 = [3528,128,268435441,-2,-14771,3,9,3,-8,1073741825];
FuzzerInjectionPoint(3);
const v4 = new Uint16Array();
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    let v6 = -663532.7850352083;
FuzzerInjectionPoint(6);
    class C7 {

    }
FuzzerInjectionPoint(8);
    let v8;
FuzzerInjectionPoint(9);
    try { v8 = new C7(); } catch (e) {}
FuzzerInjectionPoint(10);
    v8[Symbol.toStringTag] = v8;
FuzzerInjectionPoint(11);
    for (let [i14, i15] = (() => {
FuzzerInjectionPoint(12);
            let v12 = 10;
FuzzerInjectionPoint(13);
            v12--;
FuzzerInjectionPoint(14);
            return [0, v12];
FuzzerInjectionPoint(15);
        })();

        (() => {
FuzzerInjectionPoint(17);
            i15--;
FuzzerInjectionPoint(18);
            const v17 = i14 | i14;
FuzzerInjectionPoint(19);
            v17 ^ v17;
FuzzerInjectionPoint(20);
            class C19 {

            }
FuzzerInjectionPoint(22);
            C19.prototype;
FuzzerInjectionPoint(23);
            let v21;
FuzzerInjectionPoint(24);
            try { v21 = C19.apply(C7, v1); } catch (e) {}
FuzzerInjectionPoint(25);
            v21 ?? v21;
FuzzerInjectionPoint(26);
            function f23(a24) {
FuzzerInjectionPoint(27);
                Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C19 });
FuzzerInjectionPoint(28);
                return v1;
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            const v26 = %WasmStruct();
FuzzerInjectionPoint(31);
            class C27 {

            }
FuzzerInjectionPoint(33);
            try { C27.__lookupGetter__(v26); } catch (e) {}
FuzzerInjectionPoint(34);
            ~i15;
FuzzerInjectionPoint(35);
            return i14;
FuzzerInjectionPoint(36);
        })();

        ) {
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v34 = v6++;
FuzzerInjectionPoint(40);
    v34 / v34;
FuzzerInjectionPoint(41);
    const v36 = -v6;
FuzzerInjectionPoint(42);
    v36 - v36;
FuzzerInjectionPoint(43);
    class C38 {

        [-4294967295] = -4294967295;

        n(a40, a41, a42, a43) {
FuzzerInjectionPoint(46);
        }

        p(a45, a46, a47) {
FuzzerInjectionPoint(48);
        }

        [C7];

    }
FuzzerInjectionPoint(51);
    let v48 = 0;
FuzzerInjectionPoint(52);
    while (v48 < 2) {
FuzzerInjectionPoint(53);
        v0 *= v8;
FuzzerInjectionPoint(54);
        v48++;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    let v52;
FuzzerInjectionPoint(57);
    try { v52 = C38(v4); } catch (e) {}
FuzzerInjectionPoint(58);
    v52 ?? v52;
FuzzerInjectionPoint(59);
    const v54 = {};
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f5();
FuzzerInjectionPoint(62);
f5();
FuzzerInjectionPoint(63);
f5();
FuzzerInjectionPoint(64);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(65);
f5();