
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(257);
FuzzerInjectionPoint(2);
257 >> 257;
FuzzerInjectionPoint(3);
try { new Int16Array(257, v2, 257); } catch (e) {}
FuzzerInjectionPoint(4);
new Int16Array(257);
FuzzerInjectionPoint(5);
new Uint8ClampedArray(4096);
FuzzerInjectionPoint(6);
/z(a\1)/ugi;
FuzzerInjectionPoint(7);
/a\S/v;
FuzzerInjectionPoint(8);
/a[^a]*/mdvy;
FuzzerInjectionPoint(9);
function F17() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    const v19 = this?.constructor;
FuzzerInjectionPoint(12);
    try { new v19(); } catch (e) {}
FuzzerInjectionPoint(13);
    this.e = -11852;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v22 = new F17();
FuzzerInjectionPoint(16);
const v23 = new F17();
FuzzerInjectionPoint(17);
v23.b = v23;
FuzzerInjectionPoint(18);
const t17 = "toString";
FuzzerInjectionPoint(19);
t17[1] = "toString";
FuzzerInjectionPoint(20);
const t19 = "-8";
FuzzerInjectionPoint(21);
t19[1] = "-8";
FuzzerInjectionPoint(22);
const v27 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(23);
const v28 = /9a+b/mudy;
FuzzerInjectionPoint(24);
v28.dotAll = v28;
FuzzerInjectionPoint(25);
/Ka\Bb/udiy;
FuzzerInjectionPoint(26);
128n / 128n;
FuzzerInjectionPoint(27);
-536870912n << -536870912n;
FuzzerInjectionPoint(28);
const v38 = v22.__proto__;
FuzzerInjectionPoint(29);
const v39 = v38?.constructor;
FuzzerInjectionPoint(30);
try { new v39(); } catch (e) {}
FuzzerInjectionPoint(31);
for (let i43 = (() => {
FuzzerInjectionPoint(32);
        -0;
FuzzerInjectionPoint(33);
        return 0;
FuzzerInjectionPoint(34);
    })();

    i43 < 9;

    i43++) {
FuzzerInjectionPoint(37);
    v27.multiline;
FuzzerInjectionPoint(38);
    try { v38(i43); } catch (e) {}
FuzzerInjectionPoint(39);
    const t38 = "toString";
FuzzerInjectionPoint(40);
    t38.length = i43;
FuzzerInjectionPoint(41);
}