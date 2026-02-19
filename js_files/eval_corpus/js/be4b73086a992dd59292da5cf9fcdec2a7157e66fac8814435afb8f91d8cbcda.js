
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    valueOf(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = 151856190n >> 151856190n;
FuzzerInjectionPoint(4);
        try { new v7(v7, a6, v7, 12n, 151856190n); } catch (e) {}
FuzzerInjectionPoint(5);
        return v7;
FuzzerInjectionPoint(6);
    }

    #g;

}
FuzzerInjectionPoint(9);
let v10;
FuzzerInjectionPoint(10);
try { v10 = C3.bind(12n); } catch (e) {}
FuzzerInjectionPoint(11);
try { v10(); } catch (e) {}
FuzzerInjectionPoint(12);
const v12 = new C3();
FuzzerInjectionPoint(13);
let v13 = new C3();
FuzzerInjectionPoint(14);
let v14;
FuzzerInjectionPoint(15);
try {
FuzzerInjectionPoint(16);
const t0 = 151856190n;

v14 = t0(v12, v12);
FuzzerInjectionPoint(18);
} catch (e) {}
FuzzerInjectionPoint(19);
v14 ?? v14;
FuzzerInjectionPoint(20);
v13.h;
FuzzerInjectionPoint(21);
const v17 = {};
FuzzerInjectionPoint(22);
v17.h = v17;
FuzzerInjectionPoint(23);
try { Proxy.revocable(151856190n, 12n); } catch (e) {}
FuzzerInjectionPoint(24);
const v20 = new Proxy(v12, v17);
FuzzerInjectionPoint(25);
v20.h = v20;
FuzzerInjectionPoint(26);
const v21 = new C3();
FuzzerInjectionPoint(27);
const v22 = v21?.toLocaleString;
FuzzerInjectionPoint(28);
const v23 = v22?.apply;
FuzzerInjectionPoint(29);
try { new v23(v17, C3); } catch (e) {}
FuzzerInjectionPoint(30);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(31);
new WeakMap();
FuzzerInjectionPoint(32);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(33);
    const t32 = a30?.constructor;
FuzzerInjectionPoint(34);
    new t32();
FuzzerInjectionPoint(35);
    a31 / a31;

    const v41 = {

        ...a30,

        set b(a36) {

            let v40;
FuzzerInjectionPoint(40);
            try { v40 = a36(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(41);
            v13 = v40;
FuzzerInjectionPoint(42);
        },

        [a30]: a31,

        a: 12n,

    };
FuzzerInjectionPoint(46);
    return v41;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
try { f28(12n, 12n, 12n); } catch (e) {}
FuzzerInjectionPoint(49);
const v43 = f28(v13, v13, 12n);
FuzzerInjectionPoint(50);
f28(-45021n, v13, 12n);
FuzzerInjectionPoint(51);
f28(12n, C3, 151856190n);
FuzzerInjectionPoint(52);
for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(53);
    function f47() {
FuzzerInjectionPoint(54);
        return f47;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    const v48 = f47.arguments;
FuzzerInjectionPoint(57);
    v48 ?? v48;

    let v50 = 0;
FuzzerInjectionPoint(59);
    do {
FuzzerInjectionPoint(60);
        const v51 = { defineProperty: f28, isExtensible: f47, preventExtensions: f47, setPrototypeOf: f28 };
FuzzerInjectionPoint(61);
        try { v51.setPrototypeOf(v51, v51, f28); } catch (e) {}
FuzzerInjectionPoint(62);
        const v53 = v51?.isExtensible;

        try { v53(); } catch (e) {}
FuzzerInjectionPoint(64);
        try { new v53(); } catch (e) {}
FuzzerInjectionPoint(65);
        const v57 = new Proxy(v43, v51);
FuzzerInjectionPoint(66);
        v57.d = v57;
FuzzerInjectionPoint(67);
        v50++;
FuzzerInjectionPoint(68);
    } while ((() => {

            let v59 = 9;

            v59 != v59;
FuzzerInjectionPoint(71);
            v59--;
FuzzerInjectionPoint(72);
            return v50 < v59;
FuzzerInjectionPoint(73);
        })())
FuzzerInjectionPoint(74);
}