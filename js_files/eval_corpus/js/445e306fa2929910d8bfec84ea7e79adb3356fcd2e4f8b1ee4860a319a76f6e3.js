
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C6 {

    static #p(a8, a9, a10) {
FuzzerInjectionPoint(3);
        return 0.9942466490005533;
FuzzerInjectionPoint(4);
    }

    static {
FuzzerInjectionPoint(6);
        const v13 = %WasmStruct();
FuzzerInjectionPoint(7);
        try { new v13(v13, -4294967295n); } catch (e) {}
FuzzerInjectionPoint(8);
    }

    #g;

    static f;

    static d;

    static 8 = 5322n;

}
FuzzerInjectionPoint(14);
new C6();
FuzzerInjectionPoint(15);
class C17 extends C6 {

    static #o(a19, a20, a21) {
FuzzerInjectionPoint(17);
        try { C6(); } catch (e) {}
FuzzerInjectionPoint(18);
        C6.__proto__;
FuzzerInjectionPoint(19);
        super.d = -1e-15;
FuzzerInjectionPoint(20);
        C6[Symbol];
FuzzerInjectionPoint(21);
        return a21;
FuzzerInjectionPoint(22);
    }

    static b = 5322n;

    [286530.9046060629] = 268435456n;

    8;

}
FuzzerInjectionPoint(27);
new C17();
FuzzerInjectionPoint(28);
new C17();
FuzzerInjectionPoint(29);
new C17();
FuzzerInjectionPoint(30);
Float64Array.length;
FuzzerInjectionPoint(31);
const v34 = new BigInt64Array(4);
FuzzerInjectionPoint(32);
v34.slice(128, Float64Array);
FuzzerInjectionPoint(33);
const v36 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(34);
try { v36.findLastIndex(128); } catch (e) {}
FuzzerInjectionPoint(35);
const v38 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(36);
v38[442140007] = C17;
FuzzerInjectionPoint(37);
v38[442140007] = v38;
FuzzerInjectionPoint(38);
const v39 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(39);
v39[7] = v39;
FuzzerInjectionPoint(40);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(41);
function f44() {
FuzzerInjectionPoint(42);
    const v45 = [536870912,4];
FuzzerInjectionPoint(43);
    v45[7] = v45;
FuzzerInjectionPoint(44);
    for (let [i49, i50] = (() => {
FuzzerInjectionPoint(45);
            0 >>> 0;
FuzzerInjectionPoint(46);
            return [0, 10];
FuzzerInjectionPoint(47);
        })();

        (() => {
FuzzerInjectionPoint(49);
            const v51 = i50 % i50;
FuzzerInjectionPoint(50);
            v51 + v51;
FuzzerInjectionPoint(51);
            return i49;
FuzzerInjectionPoint(52);
        })();

        ) {
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    const v57 = v45[7];
FuzzerInjectionPoint(56);
    v57 ?? v57;
FuzzerInjectionPoint(57);
    const v59 = v57 ?? v57;
FuzzerInjectionPoint(58);
    const v60 = v59 << v59;
FuzzerInjectionPoint(59);
    v60 + v60;
FuzzerInjectionPoint(60);
    return f44;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f44();
FuzzerInjectionPoint(63);
f44();
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f44);
FuzzerInjectionPoint(65);
f44();