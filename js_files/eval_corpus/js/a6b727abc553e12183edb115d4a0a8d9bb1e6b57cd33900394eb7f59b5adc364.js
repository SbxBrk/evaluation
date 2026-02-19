
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 1073741824;
FuzzerInjectionPoint(4);
    this.a = 1073741824;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
[-16,10,-65536,-1847474721,-1943106886,65535,-59920,4,-43414,-15];
FuzzerInjectionPoint(10);
const v7 = [268435456,14,-7,-3450];
FuzzerInjectionPoint(11);
const v8 = [1073741824];
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    const v15 = {

        1154: v4,

        b: v5,

        h: a11,

        get a() {
FuzzerInjectionPoint(18);
            try {
FuzzerInjectionPoint(19);
                a10.o(v3, F0, this);
FuzzerInjectionPoint(20);
            } catch(e14) {
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            return a11;
FuzzerInjectionPoint(23);
        },

        d: a11,

        ...v8,

        [a10]: a11,

        __proto__: a10,

        f: a10,

    };
FuzzerInjectionPoint(30);
    return v15;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v16 = f9(v4, v7);
FuzzerInjectionPoint(33);
const v17 = f9(v16, F0);
FuzzerInjectionPoint(34);
v5 ^ v5;
FuzzerInjectionPoint(35);
new WeakMap();
FuzzerInjectionPoint(36);
f9(v3, v17);
FuzzerInjectionPoint(37);
function f25() {
FuzzerInjectionPoint(38);
    return v16;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
class C26 {

}
FuzzerInjectionPoint(42);
let v27 = 512;
FuzzerInjectionPoint(43);
const v28 = v27--;
FuzzerInjectionPoint(44);
function f29(a30, a31, a32) {
FuzzerInjectionPoint(45);
    class C33 {

        static {
FuzzerInjectionPoint(47);
            function f35() {
FuzzerInjectionPoint(48);
                const v36 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(49);
                for (let v37 = 0; v37 < 5; v37++) {
FuzzerInjectionPoint(50);
                    const v38 = v36[v37];
FuzzerInjectionPoint(51);
                    v38 - v38;
FuzzerInjectionPoint(52);
                }
FuzzerInjectionPoint(53);
                return v36;
FuzzerInjectionPoint(54);
            }
FuzzerInjectionPoint(55);
            const v40 = f35();
FuzzerInjectionPoint(56);
            v40[5] = v40;
FuzzerInjectionPoint(57);
            f35();
FuzzerInjectionPoint(58);
            f35();
FuzzerInjectionPoint(59);
        }

    }
FuzzerInjectionPoint(61);
    return v28;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f29();
FuzzerInjectionPoint(64);
f29();
FuzzerInjectionPoint(65);
%OptimizeFunctionOnNextCall(f29);
FuzzerInjectionPoint(66);
f29();