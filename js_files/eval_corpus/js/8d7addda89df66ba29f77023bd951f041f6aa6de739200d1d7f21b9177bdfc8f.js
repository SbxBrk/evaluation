
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 710509063 = -764836483;

    static #h;

    static get a() {
FuzzerInjectionPoint(5);
        new Uint8ClampedArray(7);
FuzzerInjectionPoint(6);
        new Uint8ClampedArray(222);
FuzzerInjectionPoint(7);
        const v13 = new BigUint64Array(2);
FuzzerInjectionPoint(8);
        return v13;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
C3.name;
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
const v17 = new C3();
FuzzerInjectionPoint(15);
class C18 {

    static m(a20, a21, a22) {
FuzzerInjectionPoint(17);
        const v23 = C3 / this;
FuzzerInjectionPoint(18);
        for (let i26 = 0, i27 = 10; i26 < i27; i26++, i27--) {
FuzzerInjectionPoint(19);
            const v35 = i27 != this;
FuzzerInjectionPoint(20);
            const t19 = {};
FuzzerInjectionPoint(21);
            t19.g = i27;
FuzzerInjectionPoint(22);
            const v37 = {};
FuzzerInjectionPoint(23);
            v37.g = i27;
FuzzerInjectionPoint(24);
            v37.c = v35;
FuzzerInjectionPoint(25);
            const v38 = {};
FuzzerInjectionPoint(26);
            v38.g = i27;
FuzzerInjectionPoint(27);
            v38.c = v35;
FuzzerInjectionPoint(28);
            v38.a = C3;
FuzzerInjectionPoint(29);
            const v39 = {};
FuzzerInjectionPoint(30);
            v39.g = i27;
FuzzerInjectionPoint(31);
            v39.c = v35;
FuzzerInjectionPoint(32);
            v39.a = v35;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        return v23;
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
try { new C18(); } catch (e) {}
FuzzerInjectionPoint(38);
const v41 = new C18();
FuzzerInjectionPoint(39);
const v42 = v41?.__lookupGetter__;
FuzzerInjectionPoint(40);
try { new v42(v17); } catch (e) {}
FuzzerInjectionPoint(41);
new C18();
FuzzerInjectionPoint(42);
new C18();
FuzzerInjectionPoint(43);
const v47 = new Map();
FuzzerInjectionPoint(44);
try { v47.set(-764836483, v17); } catch (e) {}
FuzzerInjectionPoint(45);
class C49 {

}
FuzzerInjectionPoint(47);
try { C49.call(v47); } catch (e) {}
FuzzerInjectionPoint(48);
class C51 {

}
FuzzerInjectionPoint(50);
try { new C51(); } catch (e) {}
FuzzerInjectionPoint(51);
const v53 = {};
FuzzerInjectionPoint(52);
function f54() {
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v56 = this.console;
FuzzerInjectionPoint(55);
try { v56.assert(); } catch (e) {}
FuzzerInjectionPoint(56);
const v58 = v56.profileEnd();
FuzzerInjectionPoint(57);
v58 ?? v58;
FuzzerInjectionPoint(58);
this?.URIError;
FuzzerInjectionPoint(59);
function f62(a63) {
FuzzerInjectionPoint(60);
    let v65;
FuzzerInjectionPoint(61);
    try { v65 = ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(62);
    v65 ?? v65;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
this[Symbol.toPrimitive] = f62;
FuzzerInjectionPoint(65);
const v69 = this.console;
FuzzerInjectionPoint(66);
v69.warn(v69, this);