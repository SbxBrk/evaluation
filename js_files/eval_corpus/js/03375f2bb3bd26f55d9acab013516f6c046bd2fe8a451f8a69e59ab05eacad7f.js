
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = C1.constructor;
FuzzerInjectionPoint(4);
C1--;
FuzzerInjectionPoint(5);
Math.tan(v2);
FuzzerInjectionPoint(6);
Math.clz32();
FuzzerInjectionPoint(7);
new v2();
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    const v11 = a9?.constructor;
FuzzerInjectionPoint(10);
    try { v11(); } catch (e) {}
FuzzerInjectionPoint(11);
    return { g: C1, ..."m", c: C1 };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
f8(C1);
FuzzerInjectionPoint(16);
let v18 = 11405 % 11405;
FuzzerInjectionPoint(17);
v18++;
FuzzerInjectionPoint(18);
[-10];
FuzzerInjectionPoint(19);
class C23 {

}
FuzzerInjectionPoint(21);
const v24 = new C23("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(22);
v24.g = v24;
FuzzerInjectionPoint(23);
const v25 = new C23();
FuzzerInjectionPoint(24);
function f26(a27, a28) {
FuzzerInjectionPoint(25);
    try { a28.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(26);
    a27[16] = a27;
FuzzerInjectionPoint(27);
    a28[16];
FuzzerInjectionPoint(28);
    a28[16] = a28;
FuzzerInjectionPoint(29);
    return {};
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v32 = f26(v24, v25);
FuzzerInjectionPoint(32);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(34);
        this.e(a35, this);
FuzzerInjectionPoint(35);
        f26(this, v32).propertyIsEnumerable(v24);
FuzzerInjectionPoint(36);
        %OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(37);
    }

    e = f26;

}
FuzzerInjectionPoint(40);
new C33(v25);
FuzzerInjectionPoint(41);
new C33(v32);