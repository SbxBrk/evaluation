
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = 1n;
FuzzerInjectionPoint(2);
v4--;
FuzzerInjectionPoint(3);
6 !== 6;
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    return 64n;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v13 = new WeakSet();
FuzzerInjectionPoint(8);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(9);
    const v20 = {

        b: 6,

        set c(a19) {
FuzzerInjectionPoint(12);
            Object.defineProperty(this, "b", { enumerable: true, set: f11 });
FuzzerInjectionPoint(13);
        },

        [v4]: v13,

        h: WeakSet,

        e: WeakSet,

        g: -1719528652n,

        c: WeakSet,

    };
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f14(6, -15, 6);
FuzzerInjectionPoint(22);
try { (3397).join(3397); } catch (e) {}
FuzzerInjectionPoint(23);
const v26 = 1571 | 1571;
FuzzerInjectionPoint(24);
v26 & v26;
FuzzerInjectionPoint(25);
const v29 = new Float64Array(1571);
FuzzerInjectionPoint(26);
Uint16Array.e = Uint16Array;
FuzzerInjectionPoint(27);
const v32 = new Uint16Array(8);
FuzzerInjectionPoint(28);
v32[1];
FuzzerInjectionPoint(29);
[-63829];
FuzzerInjectionPoint(30);
const v35 = [1073741825,2147483647,8,-1355701431,5];
FuzzerInjectionPoint(31);
const v36 = v35?.findLastIndex;
FuzzerInjectionPoint(32);
try { v36(-17111); } catch (e) {}
FuzzerInjectionPoint(33);
const v38 = [268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];
FuzzerInjectionPoint(34);
v38[5] = v38;
FuzzerInjectionPoint(35);
/gpy7QS?/udgiy;
FuzzerInjectionPoint(36);
!true;
FuzzerInjectionPoint(37);
function F42(a44, a45) {
FuzzerInjectionPoint(38);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
    const v46 = this?.constructor;

    try { new v46(this, 499365221); } catch (e) {}

    a44[703] = a44;

    a45[675];

    this.a = a45;

}
FuzzerInjectionPoint(45);
try { new F42(v29, v29); } catch (e) {}
FuzzerInjectionPoint(46);
try { new Int16Array(v35, -1719528652n, WeakSet); } catch (e) {}
FuzzerInjectionPoint(47);
const v55 = new Int8Array(1293);

v55.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(49);
0 | 0;
FuzzerInjectionPoint(50);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(51);
    const t50 = 3;
FuzzerInjectionPoint(52);
    t50.valueOf = 10;
FuzzerInjectionPoint(53);
    ("undefined")[0];
FuzzerInjectionPoint(54);
    v55[1261] = v55;
FuzzerInjectionPoint(55);
    v55.join();
FuzzerInjectionPoint(56);
}