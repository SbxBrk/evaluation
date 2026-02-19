
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new F3("K");
FuzzerInjectionPoint(6);
new F3("K");
FuzzerInjectionPoint(7);
new F3("toDateString");
FuzzerInjectionPoint(8);
("bigint").replaceAll(null, ..."K", null, ..."K", null);
FuzzerInjectionPoint(9);
const v14 = (F3 | F3) % F3;
FuzzerInjectionPoint(10);
Math.fround(v14);
FuzzerInjectionPoint(11);
+v14;
FuzzerInjectionPoint(12);
new Set();
FuzzerInjectionPoint(13);
new Int32Array(1024);
FuzzerInjectionPoint(14);
function f27() {
FuzzerInjectionPoint(15);
    v6.e /= 129;
FuzzerInjectionPoint(16);
    function F29(a31, a32) {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
        const t17 = a31.split.constructor;
FuzzerInjectionPoint(19);
        t17();
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    new F29("-5");
FuzzerInjectionPoint(22);
    return "-5";
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
BigInt64Array.valueOf = f27;
FuzzerInjectionPoint(25);
const v37 = BigInt64Array?.valueOf;
FuzzerInjectionPoint(26);
try { v37(); } catch (e) {}
FuzzerInjectionPoint(27);
new BigInt64Array(129);
FuzzerInjectionPoint(28);
new Uint8Array(512);
FuzzerInjectionPoint(29);
Uint16Array.length;
FuzzerInjectionPoint(30);
const v46 = new Uint16Array(3654);
FuzzerInjectionPoint(31);
6 >> 6;
FuzzerInjectionPoint(32);
const v50 = new Float32Array(6);
FuzzerInjectionPoint(33);
try { v50.map(v50); } catch (e) {}
FuzzerInjectionPoint(34);
new Int16Array(3847);
FuzzerInjectionPoint(35);
const v55 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(36);
v55[9] = v55;
FuzzerInjectionPoint(37);
const v56 = [-16787,-1098236850];
FuzzerInjectionPoint(38);
const v57 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(39);
function F58(a60, a61) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
new F58(v55, v55);
FuzzerInjectionPoint(43);
const v63 = new F58(v55, v55);
FuzzerInjectionPoint(44);
1e-15 + 1e-15;
FuzzerInjectionPoint(45);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(46);
const v72 = [-207.33561035990272,v56,([v63,v56,[v55,1e-15,0.7445986454425726,v56,-207.33561035990272],-207.33561035990272,v57])[4],v46];
FuzzerInjectionPoint(47);
const v76 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(55);
/()7/dvsgi;
FuzzerInjectionPoint(56);
const v78 = { ...v72 };
FuzzerInjectionPoint(57);
gc();