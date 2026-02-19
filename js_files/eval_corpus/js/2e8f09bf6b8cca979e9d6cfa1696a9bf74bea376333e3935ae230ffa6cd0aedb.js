
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);
const v4 = new F1();
FuzzerInjectionPoint(9);
let v5;
FuzzerInjectionPoint(10);
try { v5 = v4.e(); } catch (e) {}
FuzzerInjectionPoint(11);
v5 ?? v5;
FuzzerInjectionPoint(12);
const v7 = new F1();
FuzzerInjectionPoint(13);
try { v7.e(); } catch (e) {}
FuzzerInjectionPoint(14);
WeakSet.name = WeakSet;
FuzzerInjectionPoint(15);
const v10 = new WeakSet();
FuzzerInjectionPoint(16);
!(10n == 10n);
FuzzerInjectionPoint(17);
1073741824n / 1073741824n;
FuzzerInjectionPoint(18);
([8,8,11,-9007199254740992,4294967297,0,9007199254740990,59045,1,-256])[9];
FuzzerInjectionPoint(19);
[0];
FuzzerInjectionPoint(20);
[-128,-85187616,-1,553274367,-339357039,-8,-28022,978786169,-4294967295,-16339];
FuzzerInjectionPoint(21);
function f20() {
FuzzerInjectionPoint(22);
    return 1073741824n;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f20.g = f20;
FuzzerInjectionPoint(25);
const v21 = /a\S/mudg;
FuzzerInjectionPoint(26);
const v22 = /a{0,1}?(?!(a))\1/mvgiy;
FuzzerInjectionPoint(27);
v22.b = v22;
FuzzerInjectionPoint(28);
const v23 = v22.lastIndex;
FuzzerInjectionPoint(29);
v23 >>> v23;
FuzzerInjectionPoint(30);
/QL(a)\1([^123]ab|c)/vgi;
FuzzerInjectionPoint(31);
try {
FuzzerInjectionPoint(32);
const t0 = 1073741824n;
FuzzerInjectionPoint(33);
t0(v10);
FuzzerInjectionPoint(34);
} catch (e) {}
FuzzerInjectionPoint(35);
function f27(a28, a29, a30) {
FuzzerInjectionPoint(36);
    return a29;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f27(v21);
FuzzerInjectionPoint(39);