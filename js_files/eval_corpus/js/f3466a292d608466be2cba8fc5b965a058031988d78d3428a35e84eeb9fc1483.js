
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-6.162075876081784e+307,-1e-15,0.29273722032579974,-910.1881574213271,-5.0,-Infinity];
FuzzerInjectionPoint(2);
const v2 = [5.273336730328399,2.0,-4.0,1000000.0,1000000000.0,514260.2986873954,-367846.7205385885];
FuzzerInjectionPoint(3);
const v3 = /[Iz(?=a){1,10}ae]/gy;
FuzzerInjectionPoint(4);
const v4 = /c(\xed\xb0\x80)\x01((\xed\xa0\x80))\x02/siy;
FuzzerInjectionPoint(5);
const v5 = /a(?!bbb|bb)c?/ug;
FuzzerInjectionPoint(6);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.b = -452518479n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F6(v2, v3);
FuzzerInjectionPoint(11);
new F6(v1, v5, -452518479n);
FuzzerInjectionPoint(12);
class C16 {

}
FuzzerInjectionPoint(14);
function f17() {
FuzzerInjectionPoint(15);
    return {};
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
let v22 = f17();
FuzzerInjectionPoint(18);
const v23 = [-865879.4747004735];
FuzzerInjectionPoint(19);
function f24() {
FuzzerInjectionPoint(20);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(21);
        v26 - v26;
FuzzerInjectionPoint(22);
        const v28 = [-865879.4747004735];
FuzzerInjectionPoint(23);
        function f29() {
FuzzerInjectionPoint(24);
            const v31 = Uint8Array.bind(v28, Uint8Array, Uint8Array, "name");
FuzzerInjectionPoint(25);
            const v32 = v31.apply;
FuzzerInjectionPoint(26);
            const v34 = new Set();
FuzzerInjectionPoint(27);
            try { BigInt64Array.from(); } catch (e) {}
FuzzerInjectionPoint(28);
            v34[0];
FuzzerInjectionPoint(29);
            try { v32(); } catch (e) {}
FuzzerInjectionPoint(30);
            v31.name;
FuzzerInjectionPoint(31);
            function f40() {
FuzzerInjectionPoint(32);
                const v42 = ([536870912,4])[1];
FuzzerInjectionPoint(33);
                v42 | v42;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            f40();
FuzzerInjectionPoint(36);
            %OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        f29();
FuzzerInjectionPoint(39);
        f29();
FuzzerInjectionPoint(40);
        f29();
FuzzerInjectionPoint(41);
        function f48(a49) {
FuzzerInjectionPoint(42);
            const v53 = {

                a: v26,

                ...v28,

                get f() {
FuzzerInjectionPoint(46);
                },

                set a(a52) {
FuzzerInjectionPoint(48);
                    super[a52] = this;
FuzzerInjectionPoint(49);
                },

            };
FuzzerInjectionPoint(51);
            ({ 105: Symbol })[105];
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        f48();
FuzzerInjectionPoint(54);
        class C58 {

            static {
FuzzerInjectionPoint(56);
                function f60() {
FuzzerInjectionPoint(57);
                    return f60;
FuzzerInjectionPoint(58);
                }
FuzzerInjectionPoint(59);
                function f61(a62) {
FuzzerInjectionPoint(60);
                }
FuzzerInjectionPoint(61);
                const v63 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(62);
                new Proxy(v63, {});
FuzzerInjectionPoint(63);
                Object.defineProperty(this, -2, { enumerable: true, get: f60, set: f61 });
FuzzerInjectionPoint(64);
            }

        }
FuzzerInjectionPoint(66);
        `e${0.01916964444945002}bigint`;
FuzzerInjectionPoint(67);
        v22--;
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    const v75 = {

        a: -4294967295,

        get f() {
FuzzerInjectionPoint(72);
        },

        c: -163530867,

        [-869939044]: Symbol,

        ...v23,

        set b(a74) {
FuzzerInjectionPoint(77);
        },

    };
FuzzerInjectionPoint(79);
    v75[0] = v75;
FuzzerInjectionPoint(80);
    Symbol();
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
f24();
FuzzerInjectionPoint(83);
f24();
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(85);
f24();
FuzzerInjectionPoint(86);
const v82 = {};
FuzzerInjectionPoint(87);
v82.undefined = v4;
FuzzerInjectionPoint(88);
function f83(a84, a85) {
FuzzerInjectionPoint(89);
    const v86 = { ...v82, __proto__: a85 };
FuzzerInjectionPoint(90);
    let v87;
FuzzerInjectionPoint(91);
    try { v87 = v86.undefined(f83, v86); } catch (e) {}
FuzzerInjectionPoint(92);
    return v87;
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
f83(f83(10, v82), v82);