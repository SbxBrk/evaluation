
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = -2506;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
class C6 {

    static {
FuzzerInjectionPoint(10);
        let v8 = 0;
FuzzerInjectionPoint(11);
        for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(12);
            v8 < 4;
FuzzerInjectionPoint(13);
            new BigInt64Array();
FuzzerInjectionPoint(14);
            new Uint8Array();
FuzzerInjectionPoint(15);
            new Uint8ClampedArray();
FuzzerInjectionPoint(16);
            v8++;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
function F21(a23, a24, a25) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
class C26 {

    static get b() {
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
for (const v29 in 10) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v32 = new BigUint64Array();
FuzzerInjectionPoint(30);
let v33 = 11n;
FuzzerInjectionPoint(31);
class C34 {

}
FuzzerInjectionPoint(33);
function f36(a37) {
FuzzerInjectionPoint(34);
    const v50 = {

        65537: v32,

        [-4294967295]: -4294967295,

        next() {
FuzzerInjectionPoint(38);
            const v39 = {};
FuzzerInjectionPoint(39);
        },

        set a(a41) {
FuzzerInjectionPoint(41);
            super[a41] = a41;
FuzzerInjectionPoint(42);
        },

        toString(a43, a44) {
FuzzerInjectionPoint(44);
        },

        next() {
FuzzerInjectionPoint(46);
        },

        0: v33,

        n(a47) {
FuzzerInjectionPoint(49);
        },

        [2098](a49) {
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    function f51() {
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    function f52(a53) {
FuzzerInjectionPoint(56);
        v33 = a37;
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    Object.defineProperty(v50, 65536, { enumerable: true, get: f51, set: f52 });
FuzzerInjectionPoint(59);
    v50.f = a37;
FuzzerInjectionPoint(60);
    const v54 = {};
FuzzerInjectionPoint(61);
    class C55 {

        static {
FuzzerInjectionPoint(63);
            function f57() {
FuzzerInjectionPoint(64);
                return f57;
FuzzerInjectionPoint(65);
            }
FuzzerInjectionPoint(66);
            function f58(a59) {
FuzzerInjectionPoint(67);
                return C55;
FuzzerInjectionPoint(68);
            }
FuzzerInjectionPoint(69);
            const v60 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(70);
            new Proxy(v60, {});
FuzzerInjectionPoint(71);
            Object.defineProperty(this, -2, { enumerable: true, get: f57, set: f58 });
FuzzerInjectionPoint(72);
        }

    }
FuzzerInjectionPoint(74);
    v50[65536] = v50;
FuzzerInjectionPoint(75);
    const v65 = [Map,Map,Map];
FuzzerInjectionPoint(76);
    [v65,v65,Map,v65];
FuzzerInjectionPoint(77);
    return v50;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
f36();
FuzzerInjectionPoint(80);
f36();
FuzzerInjectionPoint(81);
%OptimizeFunctionOnNextCall(f36);
FuzzerInjectionPoint(82);
f36();