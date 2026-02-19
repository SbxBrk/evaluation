
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(148);
FuzzerInjectionPoint(2);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(3);
const v5 = new Int32Array(127);
FuzzerInjectionPoint(4);
try { v5.at(127); } catch (e) {}
FuzzerInjectionPoint(5);
new Uint16Array(4);
FuzzerInjectionPoint(6);
const v12 = new Uint32Array(257);
FuzzerInjectionPoint(7);
try { v12.join(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(8);
new Int8Array(148);
FuzzerInjectionPoint(9);
Float64Array.length;
FuzzerInjectionPoint(10);
const v19 = new Float64Array(129);
FuzzerInjectionPoint(11);
v19[55] = v19;
FuzzerInjectionPoint(12);
let v20 = -1000.0;
FuzzerInjectionPoint(13);
v20 >= v20;
FuzzerInjectionPoint(14);
("a")[0];
FuzzerInjectionPoint(15);
class C25 {

    static {
FuzzerInjectionPoint(17);
        try { v5("a"); } catch (e) {}
FuzzerInjectionPoint(18);
        false && false;
FuzzerInjectionPoint(19);
        let v30;
FuzzerInjectionPoint(20);
        try {
FuzzerInjectionPoint(21);
        const t0 = "a";
FuzzerInjectionPoint(22);
        v30 = t0(false, -2.0, -2.0, "a");
FuzzerInjectionPoint(23);
        } catch (e) {}
FuzzerInjectionPoint(24);
        v30 ?? v30;
FuzzerInjectionPoint(25);
        super.f = this;
FuzzerInjectionPoint(26);
    }

    set e(a33) {
FuzzerInjectionPoint(28);
        Object.defineProperty(this, "h", { configurable: true, value: "a" });
FuzzerInjectionPoint(29);
        ArrayBuffer();
FuzzerInjectionPoint(30);
        WeakSet();
FuzzerInjectionPoint(31);
        WeakSet();
FuzzerInjectionPoint(32);
        Uint8ClampedArray();
FuzzerInjectionPoint(33);
    }

}
FuzzerInjectionPoint(35);
C25[3300] = 129;
FuzzerInjectionPoint(36);
C25[3300] = 127;
FuzzerInjectionPoint(37);
11 * 11;
FuzzerInjectionPoint(38);
Array(11);
FuzzerInjectionPoint(39);
const v45 = C25[3300];
FuzzerInjectionPoint(40);
v20 = v45;
FuzzerInjectionPoint(41);
const v46 = new C25();
FuzzerInjectionPoint(42);
const v47 = v46?.hasOwnProperty;
FuzzerInjectionPoint(43);
try { v47(v45); } catch (e) {}
FuzzerInjectionPoint(44);
Object.defineProperty(v46, 8, { writable: true, enumerable: true, value: Array });
FuzzerInjectionPoint(45);
v46[8] = v45;
FuzzerInjectionPoint(46);
new C25();
FuzzerInjectionPoint(47);
const v50 = new C25();
FuzzerInjectionPoint(48);
const v51 = v50?.constructor;
FuzzerInjectionPoint(49);
try { v51(); } catch (e) {}
FuzzerInjectionPoint(50);
-0.0 ^ -0.0;
FuzzerInjectionPoint(51);
Float32Array.length = Float32Array;
FuzzerInjectionPoint(52);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(53);
const v57 = new Float32Array(129);
FuzzerInjectionPoint(54);
const v58 = Array.prototype;
FuzzerInjectionPoint(55);
try { v58.shift(); } catch (e) {}
FuzzerInjectionPoint(56);
v58.p = -2.0;
FuzzerInjectionPoint(57);
try { v58.p(v58); } catch (e) {}
FuzzerInjectionPoint(58);
const v61 = Array(v45);
FuzzerInjectionPoint(59);
v46[8] = v61;
FuzzerInjectionPoint(60);
const v62 = v57[58];
FuzzerInjectionPoint(61);
v62 + v62;
FuzzerInjectionPoint(62);
const v65 = new Uint16Array(6);
FuzzerInjectionPoint(63);
v65[3];
FuzzerInjectionPoint(64);
let v68;
FuzzerInjectionPoint(65);
try { v68 = Float32Array.from(-2.0); } catch (e) {}
FuzzerInjectionPoint(66);
new Float32Array(3834);
FuzzerInjectionPoint(67);
class C70 {

}
FuzzerInjectionPoint(69);
C70.d = C70;
FuzzerInjectionPoint(70);
let v71;
FuzzerInjectionPoint(71);
try { v71 = C70(); } catch (e) {}
FuzzerInjectionPoint(72);
const v72 = v71?.__defineGetter__;
FuzzerInjectionPoint(73);
try { v72(v57, C70); } catch (e) {}
FuzzerInjectionPoint(74);
class C74 extends C70 {

}
FuzzerInjectionPoint(76);
const v75 = { ...v68 };
FuzzerInjectionPoint(77);
class C76 {

}
FuzzerInjectionPoint(79);
class C77 extends C76 {

    1 = v61;

}