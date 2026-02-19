
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v7(); } catch (e) {}
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v9 = new C3(C3, 11405);
FuzzerInjectionPoint(8);
function f10(a11, a12) {
FuzzerInjectionPoint(9);
    a12.b = a12;
FuzzerInjectionPoint(10);
    a11[16] = a11;
FuzzerInjectionPoint(11);
    a12[16];
FuzzerInjectionPoint(12);
    a12[16] = a12;
FuzzerInjectionPoint(13);
    const v14 = {};
FuzzerInjectionPoint(14);
    v14 * a12;
FuzzerInjectionPoint(15);
    C3 = "asyncIterator";
FuzzerInjectionPoint(16);
    const v16 = {

        apply: f10,

        call: f10,

        construct: f10,

        defineProperty: f10,

        deleteProperty: f10,

        getOwnPropertyDescriptor: f10,

        getPrototypeOf: f10,

        has: f10,

        isExtensible: f10,

        ownKeys: f10,

        set: f10,

    };
FuzzerInjectionPoint(29);
    new Proxy(Uint16Array, v16);
FuzzerInjectionPoint(30);
    v14.h = v14;
FuzzerInjectionPoint(31);
    return v14;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v19 = f10(C3, v9);
FuzzerInjectionPoint(34);
v19.b = v19;
FuzzerInjectionPoint(35);
class C20 {

    constructor(a22, a23) {
FuzzerInjectionPoint(37);
        this.e(a22, this);
FuzzerInjectionPoint(38);
        f10(this, v19);
FuzzerInjectionPoint(39);
        %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(40);
    }

    e = f10;

}
FuzzerInjectionPoint(43);
Math.sin(11405);
FuzzerInjectionPoint(44);
new C20(v9);
FuzzerInjectionPoint(45);
new C20(v19);
FuzzerInjectionPoint(46);
new C20(C3);