
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -2.2250738585072014e-308;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f3.every = -1.0;
FuzzerInjectionPoint(5);
f3.a = f3;
FuzzerInjectionPoint(6);
const v4 = [-2.9052594018235233e+307,395.9802986187224,-Infinity,-282953.4013843576,-1000000.0,1000000.0,-1.0,NaN,-3.0,1000.0];
FuzzerInjectionPoint(7);
v4[2] = v4;
FuzzerInjectionPoint(8);
const v5 = [-3.0,-9.262991211908743e+307,2.4030888843637666,0.7542214594794923,4.0,-Infinity,4.737385769699138];
FuzzerInjectionPoint(9);
const v6 = v5[3];
FuzzerInjectionPoint(10);
const v7 = [0.0,-2.220446049250313e-16,1000000.0,1e-15,-976740.861580641,1.31097430295193];
FuzzerInjectionPoint(11);
v7[0] = v7;
FuzzerInjectionPoint(12);
function F8(a10, a11) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    try { a10.every(v4); } catch (e) {}
FuzzerInjectionPoint(15);
    this.f = a11;
FuzzerInjectionPoint(16);
    this.h = f3;
FuzzerInjectionPoint(17);
    this.c = v5;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v13 = new F8(v4);
FuzzerInjectionPoint(20);
v13[111] = -1.0;
FuzzerInjectionPoint(21);
new F8(v13, v5);
FuzzerInjectionPoint(22);
const v15 = new F8(f3, f3);
FuzzerInjectionPoint(23);
v15.arguments = v6;
FuzzerInjectionPoint(24);
function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(25);
    ~a18;
FuzzerInjectionPoint(26);
    a19 & a19;
FuzzerInjectionPoint(27);
    a20.arguments = a20;
FuzzerInjectionPoint(28);
    const v28 = {

        g: a18,

        b: a19,

        d: a20,

        get h() {
FuzzerInjectionPoint(33);
            v13[111] = this;
FuzzerInjectionPoint(34);
            return 0.0;
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    v28.h;
FuzzerInjectionPoint(38);
    return v28;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f16(-2.2250738585072014e-308, -1.0, -2.2250738585072014e-308, F8);
FuzzerInjectionPoint(41);
f16(1000000000.0, 1000000000.0, -2.2250738585072014e-308, v15);
FuzzerInjectionPoint(42);
f16(-2.2250738585072014e-308, -2.2250738585072014e-308, 1000000000.0, -1.0);
FuzzerInjectionPoint(43);
function F33(a35, a36, a37, a38) {
FuzzerInjectionPoint(44);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    a36 ?? a36;
FuzzerInjectionPoint(46);
    a37 ?? a37;
FuzzerInjectionPoint(47);
    a35 ?? a38;
FuzzerInjectionPoint(48);
    class C42 {

    }
FuzzerInjectionPoint(50);
    eval();
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
new F33();
FuzzerInjectionPoint(53);
function f46() {
FuzzerInjectionPoint(54);
    gc.name = gc;
FuzzerInjectionPoint(55);
    const v48 = {};
FuzzerInjectionPoint(56);
    v48.h = v48;
FuzzerInjectionPoint(57);
    gc(v48);
FuzzerInjectionPoint(58);
    for (let v50 = 0; v50 < 5; v50++) {
FuzzerInjectionPoint(59);
        let v51 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(60);
        const v53 = new Int16Array();
FuzzerInjectionPoint(61);
        function f54() {
FuzzerInjectionPoint(62);
            let v55 = /a\S/dvy;
FuzzerInjectionPoint(63);
            ({"length":v55,...v51} = v53);
FuzzerInjectionPoint(64);
            ({ a: -4294967295 }).a;
FuzzerInjectionPoint(65);
            const v59 = { maxByteLength: v55 };
FuzzerInjectionPoint(66);
            v55 ** v55;
FuzzerInjectionPoint(67);
        }
FuzzerInjectionPoint(68);
        f54();
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
f46();
FuzzerInjectionPoint(72);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(73);
f46();