
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    65 = "127";

    toString(a5, a6) {
FuzzerInjectionPoint(4);
        let v7 = C3?.d;
FuzzerInjectionPoint(5);
        let v8;
FuzzerInjectionPoint(6);
        try { v8 = a6.trimStart(); } catch (e) {}
FuzzerInjectionPoint(7);
        C3 ?? v8;
FuzzerInjectionPoint(8);
        v7 &&= a6;
FuzzerInjectionPoint(9);
        this[Symbol.search] = this;
FuzzerInjectionPoint(10);
        try { this.m("127", a6, -12, TypeError); } catch (e) {}
FuzzerInjectionPoint(11);
        const v14 = /Ac\p{General_Category=Decimal_Number}+/vgi;
FuzzerInjectionPoint(12);
        /a+b|c/vsgiy;
FuzzerInjectionPoint(13);
        /{12,[^4K\1\2(a(?:\1(b\1\2))\2)\1]*/dsy;
FuzzerInjectionPoint(14);
        let [v17] = a6;
FuzzerInjectionPoint(15);
        return v14.ignoreCase;
FuzzerInjectionPoint(16);
    }

    static [-12] = -12;

    static #c;

    d;

    static ["127"];

}
FuzzerInjectionPoint(22);
new C3();
FuzzerInjectionPoint(23);
new C3();
FuzzerInjectionPoint(24);
new C3();
FuzzerInjectionPoint(25);
const v24 = new Int32Array(3886);
FuzzerInjectionPoint(26);
new Uint16Array(6);
FuzzerInjectionPoint(27);
const v30 = new Int16Array(64);
FuzzerInjectionPoint(28);
function f32(a33) {
FuzzerInjectionPoint(29);
    function f34(a35, a36, a37) {
FuzzerInjectionPoint(30);
        return this.console.profile();
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f34();
FuzzerInjectionPoint(33);
    return f34;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
for (let v42 = 0; v42 < 100; v42++) {
FuzzerInjectionPoint(36);
    f32(v24);
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
v24["every"](f32, v30);
FuzzerInjectionPoint(39);
Int8Array[v24.toPrimitive] = f32;
FuzzerInjectionPoint(40);
const v50 = constructor().load;
FuzzerInjectionPoint(41);
try { v50(Int8Array); } catch (e) {}