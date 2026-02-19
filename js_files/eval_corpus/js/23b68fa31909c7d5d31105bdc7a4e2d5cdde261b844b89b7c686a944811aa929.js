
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
new Set();
FuzzerInjectionPoint(9);
new Int32Array(1024);
FuzzerInjectionPoint(10);
function f20() {
FuzzerInjectionPoint(11);
    v6.e /= 129;
FuzzerInjectionPoint(12);
    function F22(a24, a25) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        const t13 = a24.split.constructor;
FuzzerInjectionPoint(15);
        t13();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    new F22("-5");
FuzzerInjectionPoint(18);
    return "-5";
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
BigInt64Array.valueOf = f20;
FuzzerInjectionPoint(21);
const v30 = BigInt64Array?.valueOf;
FuzzerInjectionPoint(22);
try { v30(); } catch (e) {}
FuzzerInjectionPoint(23);
new BigInt64Array(129);
FuzzerInjectionPoint(24);
new Uint8Array(512);
FuzzerInjectionPoint(25);
Uint16Array.length;
FuzzerInjectionPoint(26);
const v39 = new Uint16Array(3654);
FuzzerInjectionPoint(27);
6 >> 6;
FuzzerInjectionPoint(28);
const v43 = new Float32Array(6);
FuzzerInjectionPoint(29);
try { v43.map(v43); } catch (e) {}
FuzzerInjectionPoint(30);
new Int16Array(3847);
FuzzerInjectionPoint(31);
const v48 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(32);
v48[9] = v48;
FuzzerInjectionPoint(33);
const v49 = [-16787,-1098236850];
FuzzerInjectionPoint(34);
const v50 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(35);
function F51(a53, a54) {
FuzzerInjectionPoint(36);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
new F51(v48, v48);
FuzzerInjectionPoint(39);
const v56 = new F51(v48, v48);
FuzzerInjectionPoint(40);
1e-15 + 1e-15;
FuzzerInjectionPoint(41);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(42);
const v65 = [-207.33561035990272,v49,([v56,v49,[v48,1e-15,0.7445986454425726,v49,-207.33561035990272],-207.33561035990272,v50])[4],v39];
FuzzerInjectionPoint(43);
const v69 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(51);
/()7/dvsgi;
FuzzerInjectionPoint(52);
const v71 = { ...v65 };
FuzzerInjectionPoint(53);
gc();