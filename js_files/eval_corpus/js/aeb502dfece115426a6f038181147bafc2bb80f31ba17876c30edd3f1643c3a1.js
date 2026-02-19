
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(4);
Array();
FuzzerInjectionPoint(5);
const v9 = new Uint32Array();
FuzzerInjectionPoint(6);
v9[85] |= 65535;
FuzzerInjectionPoint(7);
const v11 = Date();
FuzzerInjectionPoint(8);
new Int32Array(127);
FuzzerInjectionPoint(9);
const v17 = {

    [Symbol]() {
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
try { v11.setTime(Date); } catch (e) {}
FuzzerInjectionPoint(14);
[2147483648,20992,-4,63831,-1948255109,6934];
FuzzerInjectionPoint(15);
[-6285,1811915728,-1895860551,6,-866557017,512,-520252740,409601741,-2147483647,-278426485];
FuzzerInjectionPoint(16);
[-6,-1078734620,52795,16,-4294967296,255,65536];
FuzzerInjectionPoint(17);
function f22() {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f22.length;
FuzzerInjectionPoint(20);
/\P{Decimal_Number}/mdvy;
FuzzerInjectionPoint(21);
/Ga$abc+/vgy.unicodeSets;
FuzzerInjectionPoint(22);
/a?(ab|cde)\x014Ky4/mui;
FuzzerInjectionPoint(23);
new Uint32Array(3127);
FuzzerInjectionPoint(24);
new BigInt64Array(2455);
FuzzerInjectionPoint(25);
function f35(a36, a37, a38, a39) {
FuzzerInjectionPoint(26);
    const v40 = {};
FuzzerInjectionPoint(27);
}