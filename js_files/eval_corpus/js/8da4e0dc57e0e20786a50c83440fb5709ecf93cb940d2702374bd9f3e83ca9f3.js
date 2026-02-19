
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #e = 151856190n;

    valueOf(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = 151856190n >> 151856190n;
FuzzerInjectionPoint(5);
        try { new v7(v7, a6, v7, 12n, 151856190n); } catch (e) {}
FuzzerInjectionPoint(6);
        return v7;
FuzzerInjectionPoint(7);
    }

    h;

    #g;

}
FuzzerInjectionPoint(11);
C3.g = C3;
FuzzerInjectionPoint(12);
let v9;
FuzzerInjectionPoint(13);
try { v9 = C3.bind(12n); } catch (e) {}
FuzzerInjectionPoint(14);
try { v9(); } catch (e) {}
FuzzerInjectionPoint(15);
const v11 = new C3();
FuzzerInjectionPoint(16);
let v12 = new C3();
FuzzerInjectionPoint(17);
v11[v12] = -45021n;
FuzzerInjectionPoint(18);
let v13;
FuzzerInjectionPoint(19);
try {
FuzzerInjectionPoint(20);
const t0 = 151856190n;
FuzzerInjectionPoint(21);
v13 = t0(v11, v11);
FuzzerInjectionPoint(22);
} catch (e) {}
FuzzerInjectionPoint(23);
v13 ?? v13;
FuzzerInjectionPoint(24);
const v15 = v12.h;
FuzzerInjectionPoint(25);
v15 ?? v15;
FuzzerInjectionPoint(26);
const v17 = {};
FuzzerInjectionPoint(27);
v17.h = v17;
FuzzerInjectionPoint(28);
try { Proxy.revocable(151856190n, 12n); } catch (e) {}
FuzzerInjectionPoint(29);
const v20 = new Proxy(v11, v17);
FuzzerInjectionPoint(30);
v20.b = v20;
FuzzerInjectionPoint(31);
v20.h = v20;
FuzzerInjectionPoint(32);
const v21 = new C3();
FuzzerInjectionPoint(33);
const v22 = v21?.toLocaleString;
FuzzerInjectionPoint(34);
const v23 = v22?.apply;
FuzzerInjectionPoint(35);
try { new v23(v17, C3); } catch (e) {}
FuzzerInjectionPoint(36);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(37);
WeakMap.prototype = WeakMap;
FuzzerInjectionPoint(38);
new WeakMap();
FuzzerInjectionPoint(39);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(40);
    const v32 = a30?.constructor;
FuzzerInjectionPoint(41);
    try { new v32(); } catch (e) {}
FuzzerInjectionPoint(42);
    a30.d = a30;
FuzzerInjectionPoint(43);
    a31 / a31;
FuzzerInjectionPoint(44);
    const v40 = {

        ...a30,

        set b(a36) {
FuzzerInjectionPoint(47);
            let v39;
FuzzerInjectionPoint(48);
            try { v39 = a36(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(49);
            v12 = v39;
FuzzerInjectionPoint(50);
        },

        [a30]: a31,

        c: a30,

        a: 12n,

    };
FuzzerInjectionPoint(55);
    return v40;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
try { f28(12n, 12n, 12n); } catch (e) {}
FuzzerInjectionPoint(58);
const v42 = f28(v12, v12, 12n);
FuzzerInjectionPoint(59);
v42.d;
FuzzerInjectionPoint(60);
f28(-45021n, v12, 12n);
FuzzerInjectionPoint(61);
f28(12n, C3, 151856190n);
FuzzerInjectionPoint(62);
for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(63);
    function f47() {
FuzzerInjectionPoint(64);
        return f47;
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    const v48 = f47.arguments;
FuzzerInjectionPoint(67);
    v48 ?? v48;
FuzzerInjectionPoint(68);
    let v50 = 0;
FuzzerInjectionPoint(69);
    do {
FuzzerInjectionPoint(70);
        const v51 = {

            defineProperty: f28,

            isExtensible: f47,

            preventExtensions: f47,

            set: f28,

            setPrototypeOf: f28,

        };
FuzzerInjectionPoint(77);
        try { v51.setPrototypeOf(v51, v51, f28); } catch (e) {}
FuzzerInjectionPoint(78);
        const v53 = v51?.isExtensible;
FuzzerInjectionPoint(79);
        try { v53(); } catch (e) {}
FuzzerInjectionPoint(80);
        let v55;
FuzzerInjectionPoint(81);
        try { v55 = new v53(); } catch (e) {}
FuzzerInjectionPoint(82);
        v55.g = v55;
FuzzerInjectionPoint(83);
        try { new Proxy(f47, v50); } catch (e) {}
FuzzerInjectionPoint(84);
        const v58 = new Proxy(v42, v51);
FuzzerInjectionPoint(85);
        v58.d = v58;
FuzzerInjectionPoint(86);
        v50++;
FuzzerInjectionPoint(87);
    } while ((() => {
FuzzerInjectionPoint(88);
            let v60 = 9;
FuzzerInjectionPoint(89);
            v60 != v60;
FuzzerInjectionPoint(90);
            v60--;
FuzzerInjectionPoint(91);
            return v50 < v60;
FuzzerInjectionPoint(92);
        })())
FuzzerInjectionPoint(93);
    f47.arguments;
FuzzerInjectionPoint(94);
}