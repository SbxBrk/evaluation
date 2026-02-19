
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    set a(a5) {
FuzzerInjectionPoint(3);
        let v7;
FuzzerInjectionPoint(4);
        try { v7 = this["max"](); } catch (e) {}
FuzzerInjectionPoint(5);
        a5.toString = v7;
FuzzerInjectionPoint(6);
        super.e = this;
FuzzerInjectionPoint(7);
    }

    valueOf(a9, a10) {
FuzzerInjectionPoint(9);
        let v8 = this;
FuzzerInjectionPoint(10);
        Object.defineProperty(v8, 4294967296, { configurable: true, enumerable: true, value: a9 });
FuzzerInjectionPoint(11);
        -a9;
FuzzerInjectionPoint(12);
        v8--;
FuzzerInjectionPoint(13);
        a9 - a9;
FuzzerInjectionPoint(14);
        return a10;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v16 = new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
const v18 = new C3();
FuzzerInjectionPoint(20);
class C22 extends C3 {

    #n(a24, a25, a26, a27) {
FuzzerInjectionPoint(22);
        try { a26.o(a27, C3, this); } catch (e) {}
FuzzerInjectionPoint(23);
        super.a += a25;
FuzzerInjectionPoint(24);
        C3.c **= a25;
FuzzerInjectionPoint(25);
        typeof a25 === "function";
FuzzerInjectionPoint(26);
        return "function";
FuzzerInjectionPoint(27);
    }

    constructor(a33, a34) {
FuzzerInjectionPoint(29);
        super();
FuzzerInjectionPoint(30);
        v18.h = v16;
FuzzerInjectionPoint(31);
    }

    static [256];

}
FuzzerInjectionPoint(34);
new C22(v16, -1024, v18);
FuzzerInjectionPoint(35);
new C22(v18, 16);
FuzzerInjectionPoint(36);
new C22(C3, 268435439);
FuzzerInjectionPoint(37);
function f38() {
FuzzerInjectionPoint(38);
    const v39 = f38.toLocaleString();
FuzzerInjectionPoint(39);
    const v40 = /t/ug;
FuzzerInjectionPoint(40);
    const v41 = v40.constructor;
FuzzerInjectionPoint(41);
    v41.$8 = v41;
FuzzerInjectionPoint(42);
    const v42 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(43);
    function f43() {
FuzzerInjectionPoint(44);
        return v39;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    Object.defineProperty(v42, "toString", { enumerable: true, value: f43 });
FuzzerInjectionPoint(47);
    v39.replace(v40, v42);
FuzzerInjectionPoint(48);
    return v41;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f38(16, v18, C22);