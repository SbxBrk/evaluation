
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.d = f0;
FuzzerInjectionPoint(6);
    this.g = f0;
FuzzerInjectionPoint(7);
    this.e = f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1();
FuzzerInjectionPoint(10);
const v4 = new F1();
FuzzerInjectionPoint(11);
try { v4.d(); } catch (e) {}
FuzzerInjectionPoint(12);
const v6 = new F1();
FuzzerInjectionPoint(13);
try { v6.e(); } catch (e) {}
FuzzerInjectionPoint(14);
const v8 = /(\p{Script=Greek})/ui;
FuzzerInjectionPoint(15);
/(a)/mugiy;
FuzzerInjectionPoint(16);
/a\xed\xa0\x80[\c_]\c(\xed\xb0\x80)\x01[^E+]*/mdgy;
FuzzerInjectionPoint(17);
799 >>> 799;
FuzzerInjectionPoint(18);
new Int32Array(799);
FuzzerInjectionPoint(19);
new Int32Array(127);
FuzzerInjectionPoint(20);
const v20 = new Int16Array(256);
FuzzerInjectionPoint(21);
const v23 = new Uint8Array(3118);
FuzzerInjectionPoint(22);
try { Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, v23); } catch (e) {}
FuzzerInjectionPoint(23);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(24);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(25);
const v27 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(26);
const v30 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(27);
try { v30.reduce(f0); } catch (e) {}
FuzzerInjectionPoint(28);
512 / 512;
FuzzerInjectionPoint(29);
-1073741824 + -1073741824;
FuzzerInjectionPoint(30);
try { new Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(31);
122 + 122;
FuzzerInjectionPoint(32);
const v43 = Array(122);
FuzzerInjectionPoint(33);
v43[40] = v43;
FuzzerInjectionPoint(34);
const v44 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(35);
const v45 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(36);
try { v45.toReversed(); } catch (e) {}
FuzzerInjectionPoint(37);
let v47;
FuzzerInjectionPoint(38);
try { v47 = v45.slice(3118, 1); } catch (e) {}
FuzzerInjectionPoint(39);
const v48 = v47?.constructor;
FuzzerInjectionPoint(40);
try { new v48(v8); } catch (e) {}
FuzzerInjectionPoint(41);
const v50 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(42);
let v51 = v50[1];
FuzzerInjectionPoint(43);
v51--;
FuzzerInjectionPoint(44);
function f54(a55, a56) {
FuzzerInjectionPoint(45);
    a56 ?? a56;
FuzzerInjectionPoint(46);
    a55[79] = v27;
FuzzerInjectionPoint(47);
    a55[1] = a55;
FuzzerInjectionPoint(48);
    const v58 = a56 ?? a56;
FuzzerInjectionPoint(49);
    v58 ?? v58;
FuzzerInjectionPoint(50);
    Object.defineProperty(a55, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(51);
    const v60 = { 3: v45, [v43]: v44, __proto__: v43, ...v50 };
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
try { f54(v51); } catch (e) {}
FuzzerInjectionPoint(54);
f54(v43, v43, v20);
FuzzerInjectionPoint(55);