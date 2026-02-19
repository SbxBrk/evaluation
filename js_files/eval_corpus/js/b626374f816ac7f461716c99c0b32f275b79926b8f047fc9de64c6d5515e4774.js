
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F7() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C9 {

}
FuzzerInjectionPoint(9);
new F7();
FuzzerInjectionPoint(10);
new F7();
FuzzerInjectionPoint(11);
F7[Symbol] = F1;
FuzzerInjectionPoint(12);
function F15(a17) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v19 = new Date();
FuzzerInjectionPoint(16);
v19.setUTCMilliseconds(-4294967295);
FuzzerInjectionPoint(17);
const v22 = WeakMap.constructor;
FuzzerInjectionPoint(18);
try { v22(v19); } catch (e) {}
FuzzerInjectionPoint(19);
let v25 = undefined;
FuzzerInjectionPoint(20);
const v26 = { c: -3.842776248700382 };
FuzzerInjectionPoint(21);
v25 = v26;
FuzzerInjectionPoint(22);
v26.d = v26;
FuzzerInjectionPoint(23);
[];
FuzzerInjectionPoint(24);
const v30 = Date();
FuzzerInjectionPoint(25);
function F35(a37, a38) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    v30 ?? v30;
FuzzerInjectionPoint(28);
    a38 / a38;
FuzzerInjectionPoint(29);
    this.e = a37;
FuzzerInjectionPoint(30);
    const v41 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(31);
    function f42(a43) {
FuzzerInjectionPoint(32);
        Date.UTC(9, "003", a43);
FuzzerInjectionPoint(33);
        Date.parse("a");
FuzzerInjectionPoint(34);
        return 9;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    v41.toString = f42;
FuzzerInjectionPoint(37);
    const v49 = typeof [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(38);
    v49.length;
FuzzerInjectionPoint(39);
    v49 - v49;
FuzzerInjectionPoint(40);
    return BigInt64Array;
FuzzerInjectionPoint(41);
    this.b = -15;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
F35.d = F35;
FuzzerInjectionPoint(44);
new F35(9, -15);
FuzzerInjectionPoint(45);
-(-15);
FuzzerInjectionPoint(46);
65535 | 65535;
FuzzerInjectionPoint(47);
Float32Array.name;
FuzzerInjectionPoint(48);
new Float32Array(9, 9, 9);
FuzzerInjectionPoint(49);
try { Float32Array.find(v22); } catch (e) {}
FuzzerInjectionPoint(50);
Int32Array.length = Int32Array;
FuzzerInjectionPoint(51);
new Int32Array(1);
FuzzerInjectionPoint(52);
new F35(1056652369, 1056652369);
FuzzerInjectionPoint(53);
new F35(-15, 1056652369);
FuzzerInjectionPoint(54);
[-4.0,1000000.0,-909021.8225017696,3.0,-8.564594564889322];
FuzzerInjectionPoint(55);
[7.174820139266906,1e-15,-38.060687260041504];
FuzzerInjectionPoint(56);
([8.828071347041047e+307,-4.0,0.566702569171257])[2];
FuzzerInjectionPoint(57);
const v73 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x0E, 0x02, 0x7F, 0x01, 0x41, 0x08,

    0x0B, 0x7D, 0x01, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x0B, 0x07,

    0x13, 0x03, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x03, 0x77,

    0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(66);
try { v73.constructor(-15); } catch (e) {}