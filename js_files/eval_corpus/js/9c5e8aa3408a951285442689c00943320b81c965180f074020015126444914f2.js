
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = /Bq/vsiy;
FuzzerInjectionPoint(5);
v2.sticky = v2;
FuzzerInjectionPoint(6);
const v3 = /m2r+/usi;
FuzzerInjectionPoint(7);
v3.sticky = v3;
FuzzerInjectionPoint(8);
const v4 = /\u0034(ab|cde)\1*/dvsiy;
FuzzerInjectionPoint(9);
const v5 = [257,-221336722,1073741824,1924771494,64,2147483648,-11182,512];
FuzzerInjectionPoint(10);
const v6 = [-301079993,-273106660,-2147483647,-9223372036854775807,-65535,-268435456,-40831];
FuzzerInjectionPoint(11);
let v7;
FuzzerInjectionPoint(12);
try { v7 = v6.toString(); } catch (e) {}
FuzzerInjectionPoint(13);
let v8;
FuzzerInjectionPoint(14);
try { v8 = v7.lastIndexOf(v7); } catch (e) {}
FuzzerInjectionPoint(15);
const v9 = [536870888,10,1458258353,1000];
FuzzerInjectionPoint(16);
try { v9.keys(); } catch (e) {}
FuzzerInjectionPoint(17);
let v12 = 2n;
FuzzerInjectionPoint(18);
v12++;
FuzzerInjectionPoint(19);
const v14 = v12 < v12;
FuzzerInjectionPoint(20);
let v15 = -4294967296n;
FuzzerInjectionPoint(21);
v15++;
FuzzerInjectionPoint(22);
const v17 = v15 | v15;
FuzzerInjectionPoint(23);
const v20 = new Uint16Array(9);
FuzzerInjectionPoint(24);
v20[6];
FuzzerInjectionPoint(25);
3 % 3;
FuzzerInjectionPoint(26);
Float32Array.length = Float32Array;
FuzzerInjectionPoint(27);
new Float32Array(3);
FuzzerInjectionPoint(28);
const v27 = ~3901;
FuzzerInjectionPoint(29);
let v28;
FuzzerInjectionPoint(30);
try { v28 = new Float32Array(3, v27, v27); } catch (e) {}
FuzzerInjectionPoint(31);
v28.BYTES_PER_ELEMENT = v28;
FuzzerInjectionPoint(32);
new Float32Array(3901);
FuzzerInjectionPoint(33);
try { BigInt64Array.of(); } catch (e) {}
FuzzerInjectionPoint(34);
let v32;
FuzzerInjectionPoint(35);
try { v32 = BigInt64Array(3, 9, v5); } catch (e) {}
FuzzerInjectionPoint(36);
const v33 = v32?.constructor;
FuzzerInjectionPoint(37);
try { v33(3901, v8, v14); } catch (e) {}
FuzzerInjectionPoint(38);
function f35() {
FuzzerInjectionPoint(39);
    return v9;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
function f36() {
FuzzerInjectionPoint(42);
    return v27;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
let v37;
FuzzerInjectionPoint(45);
try { v37 = f36(); } catch (e) {}
FuzzerInjectionPoint(46);
try { v37(43334, v37, v15); } catch (e) {}
FuzzerInjectionPoint(47);
let v39;
FuzzerInjectionPoint(48);
try { v39 = f35.forEach(f36); } catch (e) {}
FuzzerInjectionPoint(49);
v39 ?? v39;
FuzzerInjectionPoint(50);
const v41 = v39 ?? v39;
FuzzerInjectionPoint(51);
const v42 = v41 ?? v41;
FuzzerInjectionPoint(52);
v42 ?? v42;
FuzzerInjectionPoint(53);
try { Uint32Array(v3, v17, 3127); } catch (e) {}
FuzzerInjectionPoint(54);
try { Uint32Array.of(); } catch (e) {}
FuzzerInjectionPoint(55);
let v48;
FuzzerInjectionPoint(56);
try { v48 = Uint32Array(-1866687920n, v4, Float32Array); } catch (e) {}
FuzzerInjectionPoint(57);
const v49 = v48 ?? v48;
FuzzerInjectionPoint(58);
const v50 = new Uint32Array(3127);
FuzzerInjectionPoint(59);
v50.c = v50;
FuzzerInjectionPoint(60);
function f51() {
FuzzerInjectionPoint(61);
    function F52(a54, a55, a56, a57) {
FuzzerInjectionPoint(62);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    F52(F52, v3, v49);
FuzzerInjectionPoint(65);
    return Uint32Array;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);