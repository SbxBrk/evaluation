
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/(?:a*)*(?:a*)*/siy;
FuzzerInjectionPoint(2);
/[E?]/dvsiy;
FuzzerInjectionPoint(3);
/a+?/vgy;
FuzzerInjectionPoint(4);
class C3 {

    static o(a5) {
FuzzerInjectionPoint(6);
        new Uint32Array(235);
FuzzerInjectionPoint(7);
        new BigUint64Array(15);
FuzzerInjectionPoint(8);
        new Float32Array(9);
FuzzerInjectionPoint(9);
        return Float32Array;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v15 = new C3();
FuzzerInjectionPoint(13);
const v16 = v15?.constructor;
FuzzerInjectionPoint(14);
try { new v16(); } catch (e) {}
FuzzerInjectionPoint(15);
const v18 = new C3();
FuzzerInjectionPoint(16);
const v19 = v18?.constructor;
FuzzerInjectionPoint(17);
try { new v19(); } catch (e) {}
FuzzerInjectionPoint(18);
const v21 = new C3();
FuzzerInjectionPoint(19);
const v22 = v21?.constructor;
FuzzerInjectionPoint(20);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(21);
class C24 extends C3 {

    static set c(a26) {
FuzzerInjectionPoint(23);
        v21.__proto__;
FuzzerInjectionPoint(24);
        super[this] = v18;
FuzzerInjectionPoint(25);
        super[this] = v15;
FuzzerInjectionPoint(26);
    }

    static valueOf(a29, a30, a31) {
FuzzerInjectionPoint(28);
        const t27 = {};
FuzzerInjectionPoint(29);
        t27.b = v21;
FuzzerInjectionPoint(30);
        const v33 = {};
FuzzerInjectionPoint(31);
        v33.b = v21;
FuzzerInjectionPoint(32);
        v33.d = v15;
FuzzerInjectionPoint(33);
        const v34 = {};
FuzzerInjectionPoint(34);
        v34.b = v21;
FuzzerInjectionPoint(35);
        v34.d = v15;
FuzzerInjectionPoint(36);
        v34.f = a31;
FuzzerInjectionPoint(37);
        const v35 = {};
FuzzerInjectionPoint(38);
        v35.b = v21;
FuzzerInjectionPoint(39);
        v35.d = v15;
FuzzerInjectionPoint(40);
        v35.f = a30;
FuzzerInjectionPoint(41);
        return a29;
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
const v36 = new C24();
FuzzerInjectionPoint(45);
const v37 = v36?.constructor;
FuzzerInjectionPoint(46);
try { new v37(); } catch (e) {}
FuzzerInjectionPoint(47);
new C24();
FuzzerInjectionPoint(48);
new C24();
FuzzerInjectionPoint(49);
const v43 = this.console;
FuzzerInjectionPoint(50);
const v45 = this.console;
FuzzerInjectionPoint(51);
try { v45.time(); } catch (e) {}
FuzzerInjectionPoint(52);
function f47() {
FuzzerInjectionPoint(53);
    try { Uint16Array.bind(1073741824); } catch (e) {}
FuzzerInjectionPoint(54);
    new Uint16Array(1073741824);
FuzzerInjectionPoint(55);
    return v36;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
Symbol.a = Symbol;
FuzzerInjectionPoint(58);
Symbol.toPrimitive;
FuzzerInjectionPoint(59);
function f54(a55, a56) {
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v57 = v45.time(v45);
FuzzerInjectionPoint(62);
v57 ?? v57;
FuzzerInjectionPoint(63);
v43.timeEnd();