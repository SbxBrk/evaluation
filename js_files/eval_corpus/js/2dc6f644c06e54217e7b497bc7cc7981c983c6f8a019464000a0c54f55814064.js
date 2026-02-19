
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
[v1,v1];
FuzzerInjectionPoint(3);
const v4 = Date();
FuzzerInjectionPoint(4);
const v5 = v4.constructor;
FuzzerInjectionPoint(5);
const v6 = v5?.bind;
FuzzerInjectionPoint(6);
try { new v6(v5); } catch (e) {}
FuzzerInjectionPoint(7);
let v8 = -15;
FuzzerInjectionPoint(8);
-9;
FuzzerInjectionPoint(9);
function F11(a13, a14) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    const v15 = this?.__defineGetter__;
FuzzerInjectionPoint(12);
    try { new v15(v4, v8); } catch (e) {}
FuzzerInjectionPoint(13);
    a14 / a14;
FuzzerInjectionPoint(14);
    this.e = a13;
FuzzerInjectionPoint(15);
    const v18 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(16);
    const v19 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(17);
    const v21 = typeof v18.concat(...v19, ...v19, ...v18, v1);
FuzzerInjectionPoint(18);
    try { v21.codePointAt(v18); } catch (e) {}
FuzzerInjectionPoint(19);
    function f24() {
FuzzerInjectionPoint(20);
        return BigInt64Array;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    this.b = v8;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
F11.d = F11;
FuzzerInjectionPoint(25);
new F11(9, v8);
FuzzerInjectionPoint(26);
const v26 = v8++;
FuzzerInjectionPoint(27);
65535 % 65535;
FuzzerInjectionPoint(28);
try { new Float32Array(9, 9, 9); } catch (e) {}
FuzzerInjectionPoint(29);
new Float32Array(65535);
FuzzerInjectionPoint(30);
new Int32Array(1);
FuzzerInjectionPoint(31);
new F11(1056652369, 1056652369);
FuzzerInjectionPoint(32);
new F11(v8, 1056652369);
FuzzerInjectionPoint(33);
[-4.0,1000000.0,-909021.8225017696,3.0,-8.564594564889322];
FuzzerInjectionPoint(34);
[7.174820139266906,1e-15,-38.060687260041504];
FuzzerInjectionPoint(35);
([8.828071347041047e+307,-4.0,0.566702569171257])[2];
FuzzerInjectionPoint(36);
const v44 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x0E, 0x02, 0x7F, 0x01, 0x41, 0x08,

    0x0B, 0x7D, 0x01, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x0B, 0x07,

    0x13, 0x03, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x03, 0x77,

    0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(45);
try { v44.constructor(v26); } catch (e) {}