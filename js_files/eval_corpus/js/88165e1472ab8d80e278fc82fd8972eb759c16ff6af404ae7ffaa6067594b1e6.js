
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2732);
FuzzerInjectionPoint(2);
new Uint32Array(127);
FuzzerInjectionPoint(3);
new Float32Array(923);
FuzzerInjectionPoint(4);
function f9(a10, a11) {
FuzzerInjectionPoint(5);
    const v33 = {

        [a11](a13, a14) {
FuzzerInjectionPoint(7);
        },

        p(a16) {
FuzzerInjectionPoint(9);
            super.d ||= a16;
FuzzerInjectionPoint(10);
            return 127;
FuzzerInjectionPoint(11);
        },

        [Uint32Array]: a10,

        132: a11,

        [a10]: 127,

        a: 2732,

        [f9](a19, a20) {
FuzzerInjectionPoint(17);
            new Proxy(a19, { deleteProperty: f9, has: f9, ownKeys: f9 });
FuzzerInjectionPoint(18);
            const v25 = v2[this[a19]];
FuzzerInjectionPoint(19);
            function f26() {
FuzzerInjectionPoint(20);
                return ({ a: -4294967295 }).a;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            %OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(23);
            for (let v30 = 0; v30 < 32; v30++) {
FuzzerInjectionPoint(24);
                v25["p" + v30] = v30;
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            return a10;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    v33[132];
FuzzerInjectionPoint(30);
    return v33;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f9(127, Float32Array);
FuzzerInjectionPoint(33);
class C37 {

    m(a39) {
FuzzerInjectionPoint(35);
        function f40(a41, a42) {
FuzzerInjectionPoint(36);
            return a42;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        Worker(f40, -26101);
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
try { new C37(); } catch (e) {}
FuzzerInjectionPoint(42);
f9(127, Uint32Array);
FuzzerInjectionPoint(43);
const v47 = f9(923, v2);
FuzzerInjectionPoint(44);
v47[923] = v47;
FuzzerInjectionPoint(45);
function f48(a49, a50, a51) {
FuzzerInjectionPoint(46);
    a49 ?? a49;
FuzzerInjectionPoint(47);
    const v53 = v47.constructor;
FuzzerInjectionPoint(48);
    try { v53.preventExtensions(v53); } catch (e) {}
FuzzerInjectionPoint(49);
    v53.getOwnPropertyDescriptors(v53);
FuzzerInjectionPoint(50);
    const v56 = [536870912,4];
FuzzerInjectionPoint(51);
    const v57 = v56.unshift(v56);
FuzzerInjectionPoint(52);
    const v58 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(53);
    const v60 = Symbol.toPrimitive;
FuzzerInjectionPoint(54);
    Symbol.for(v60.description);
FuzzerInjectionPoint(55);
    v58[v60] = v57;
FuzzerInjectionPoint(56);
    const v69 = {

        m(a65, a66, a67) {
FuzzerInjectionPoint(58);
            new a67(v58, v58);
FuzzerInjectionPoint(59);
            return Symbol;
FuzzerInjectionPoint(60);
        },

    };
FuzzerInjectionPoint(62);
    Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(63);
    const t62 = Uint32Array.constructor;
FuzzerInjectionPoint(64);
    t62();
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
f48.d = f48;
FuzzerInjectionPoint(67);
const v73 = f48();
FuzzerInjectionPoint(68);
v73 ?? v73;
FuzzerInjectionPoint(69);
f48();
FuzzerInjectionPoint(70);
v2 % v2;
FuzzerInjectionPoint(71);
function f77() {
FuzzerInjectionPoint(72);
    function f78() {
FuzzerInjectionPoint(73);
        -4294967295 - -4294967295;
FuzzerInjectionPoint(74);
        return ({ a: -4294967295 }).a;
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    f78();
FuzzerInjectionPoint(77);
    %OptimizeMaglevOnNextCall(f78);
FuzzerInjectionPoint(78);
    const v84 = f78();
FuzzerInjectionPoint(79);
    v84 - v84;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
const v86 = f77();
FuzzerInjectionPoint(82);
v86 ?? v86;